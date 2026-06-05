# Microservices CRM Back-End v2

NestJS monorepo con arquitectura de microservicios TCP. Un api-gateway HTTP recibe todas las peticiones y las delega a los servicios internos.

## Estructura del monorepo

```
apps/
  api-gateway/     Puerto 3000 — HTTP entry point, enruta a los demás servicios
  auth/            Puerto 3001 — Autenticación y usuarios
  back-office/     Puerto 3002 — Administración interna
  crm/             Puerto 3003 — Gestión de contactos y leads
  payment/         Puerto 3006 — Pagos y transacciones
  notification/    Puerto 3008 — Notificaciones

libs/
  common-core/     Infraestructura transversal: excepciones, filtros, proxy, contexto, middlewares, interceptores, logger, utils
  common-dto/      Data Transfer Objects compartidos por dominio
  common-enum/     Enums compartidos por dominio
  common-response/ Estructuras de respuesta compartidas
```

## Infraestructura docker

```
postgres     Puerto 5432 — PostgreSQL (auth, back-office, crm, payment)
mongodb      Puerto 27017 — MongoDB (notification)
loki         Puerto 3100 — Grafana Loki (receptor de logs)
grafana      Puerto 3300 — Grafana UI (http://localhost:3300, admin/admin)
```

## Comunicación entre servicios

El `api-gateway` se comunica con cada microservicio por **TCP**. Cada folder de `apps/api-gateway/src/app/<servicio>/` tiene su propio proxy (`<servicio>.proxy.ts`) que extiende `AbstractProxy` de `@libs/common-core`. Un folder no puede usar el proxy de otro servicio.

El proxy envuelve cada mensaje en un `RpcEnvelope<T> { data, correlationId }` para propagar el contexto de correlación a través de la red.

## libs/common-core

Única librería de infraestructura que consumen todos los servicios. Path alias: `@libs/common-core`.

```
src/
  context/
    CorrelationContext       AsyncLocalStorage para propagar correlationId
    RpcEnvelope<T>           Envelope { data, correlationId } para mensajes TCP

  exceptions/
    ServiceExceptionType     Enum: VALIDATION, AUTHENTICATION, AUTHORIZATION,
                             NOT_FOUND, CONFLICT, BUSINESS_RULE,
                             EXTERNAL_SERVICE, INTERNAL
    ServiceException         Base de todas las excepciones de dominio
                             Campos: code, title, subdomain, description, httpCode, type
    ServiceUnavailableException  Lanzada por AbstractProxy cuando un servicio no responde

  filters/
    AllHttpExceptionsFilter  Global en api-gateway — mapea ServiceException → HTTP response
    AllRpcExceptionsFilter   Global en microservicios — mapea ServiceException → RpcException

  interceptors/
    HttpContextInterceptor   Global en api-gateway — lee req.correlationId / req.userPayload / req.customerPayload
                             e hidrata los ALS (CorrelationContext, UserContext, CustomerContext)
                             Equivalente HTTP de RpcContextInterceptor
    RpcContextInterceptor    Global en microservicios — des-envuelve RpcEnvelope, hidrata todos los ALS
    RpcLoggingInterceptor    Log de entrada/salida de cada handler RPC

  logger/
    buildLoggerOptions()     Único punto de configuración de pino para toda la app
                             Cada servicio lo llama con { serviceName, lokiHost, nodeEnv }

  middlewares/
    CorrelationMiddleware    Lee x-correlation-id del request o genera uno nuevo; escribe req.correlationId
    LoggingMiddleware        Log HTTP con método, path, status y duración

  proxy/
    AbstractProxy            Base de todos los proxies; crea ClientProxy TCP dinámicamente

  utils/
    generateUuid()           Único punto de generación de IDs en toda la aplicación (uuid v7)
```

## Logging centralizado

Stack: **nestjs-pino → pino-loki → Grafana Loki → Grafana UI**

Cada servicio registra `LoggerModule.forRootAsync(...)` en su módulo raíz, pasando su `logger.config.ts` (patrón `registerAs('logger', ...)`). La factory `buildLoggerOptions` configura:
- **pino-loki** siempre: envía logs estructurados a Loki con label `service_name`
- **pino-pretty** en `development`: logs legibles en consola

El `mixin` de pino inyecta `correlationId` como campo estructurado en cada línea de log, tanto en el gateway (HTTP) como en los microservicios (TCP). El `correlationId` viene del `CorrelationContext` (AsyncLocalStorage).

En Grafana Explore se puede hacer queries como:
```logql
{service_name="auth"} | json | correlationId="<id>"
```

Los logs del `LoggingMiddleware` y `RpcLoggingInterceptor` no incluyen el prefijo `[correlationId]` en el mensaje — ese campo aparece estructurado en el JSON (campo `correlationId`).

## Convenciones de código

### IDs — siempre uuid v7

Usar únicamente `generateUuid()` de `@libs/common-core` para **cualquier** generación de ID en la aplicación: correlation ids, ids de entidades, tokens, etc. Nunca llamar `crypto.randomUUID()`, `v4()`, `v7()` ni ningún otro generador directamente.

```typescript
// Correcto
import { generateUuid } from '@libs/common-core';
const id = generateUuid();

// Incorrecto
import { v7 } from 'uuid';
const id = v7();
```

### Excepciones de dominio

Cada microservicio define sus propias excepciones extendiendo `ServiceException`. Se preconfiguran internamente para lanzarse sin argumentos.

```typescript
// Definición en apps/<servicio>/src/exceptions/
export class UserNotFoundException extends ServiceException {
  constructor() {
    super({
      code: 'AUTH_003',
      title: 'User Not Found',
      subdomain: 'auth',
      description: 'No user was found with the provided identifier',
      httpCode: 404,
      type: ServiceExceptionType.NOT_FOUND,
    });
  }
}

// Uso
throw new UserNotFoundException();
```

Nunca lanzar `HttpException` ni `RpcException` en código de negocio. Los filtros globales hacen el mapeo.

Códigos de error por servicio:
- `AUTH_XXX` — auth
- `BOF_XXX` — back-office
- `CRM_XXX` — crm
- `PAY_XXX` — payment
- `NTF_XXX` — notification
- `GATEWAY_XXX` — api-gateway / infraestructura

### Indentación y estilo

Prettier: 2 espacios, single quotes, trailing commas, print width 120.

**Siempre llaves completas en `if/else/for`** — nunca condensar en una línea:

```typescript
// Correcto
if (exception instanceof ServiceException) {
  return throwError(() => exception);
}

// Incorrecto
if (exception instanceof ServiceException) return throwError(() => exception);
```

**Instancias como `const` separadas** antes de asignarlas — nunca `new` inline como argumento:

```typescript
// Correcto
const validationPipe = new ValidationPipe({ ... });
const exceptionFilter = new AllRpcExceptionsFilter();
app.useGlobalPipes(validationPipe);
app.useGlobalFilters(exceptionFilter);

// Incorrecto
app.useGlobalPipes(new ValidationPipe({ ... }));
app.useGlobalFilters(new AllRpcExceptionsFilter());
```

**No reducir código** — no compactar estructuras para ganar líneas. Claridad sobre brevedad.

### Swagger y class-validator — siempre con descripción

Todos los decoradores de Swagger y class-validator deben tener descripción. Sin textos largos — frases cortas y directas.

**`@ApiProperty`** — siempre con `description`:
```typescript
// Correcto
@ApiProperty({ description: 'User email address' })
email: string;

// Incorrecto
@ApiProperty()
email: string;
```

**`@ApiResponse`** — siempre con `description`:
```typescript
// Correcto
@ApiResponse({ status: 200, type: LoginResponse, description: 'JWT tokens' })
@ApiResponse({ status: 401, description: 'Invalid credentials' })

// Incorrecto
@ApiResponse({ status: 200, type: LoginResponse })
```

**`@ApiBody`** — siempre con `description`:
```typescript
// Correcto
@ApiBody({ type: LoginDto, description: 'Email and password' })

// Incorrecto
@ApiBody({ type: LoginDto })
```

**class-validator** — siempre con `message` en validaciones no obvias:
```typescript
// Correcto
@Matches(/^(?=.*[A-Z])(?=.*\d).{8,}$/, { message: 'Min 8 chars, one uppercase, one number' })
@IsUUID('all', { message: 'Must be a valid UUID' })

// Incorrecto
@Matches(/^(?=.*[A-Z])(?=.*\d).{8,}$/)
```

Las validaciones estándar (`@IsEmail`, `@IsString`, `@IsNotEmpty`, `@IsNumber`) no necesitan `message` — su error por defecto es suficiente.

### Naming convention: libs ↔ features (regla del proyecto)

Los archivos de `libs/` se nombran igual que el feature al que pertenecen — **un archivo por feature/submodule**. La tríada es:

```
api-gateway/app/<servicio>/controllers/<feature>.controller.ts   ← controller HTTP
apps/<servicio>/src/app/<feature>/                               ← controller RPC + use-cases
libs/common-dto/src/<servicio>/<feature>.dto.ts
libs/common-response/src/<servicio>/<feature>.response.ts
libs/common-enum/src/<servicio>/<feature>.enum.ts                (si aplica)
```

El nombre del archivo `.controller.ts` en el gateway coincide exactamente con el nombre del folder del feature en el microservicio. Esto hace la navegación directa e intuitiva.

Ejemplo para `auth/sign-up`:
- `apps/api-gateway/src/app/auth/controllers/sign-up.controller.ts`
- `apps/auth/src/app/sign-up/` — `controllers/` + `use-cases/` + `sign-up.module.ts`
- `libs/common-dto/src/auth/sign-up.dto.ts` — SignUpDto, ResendEmailDto, VerificationDto
- `libs/common-response/src/auth/sign-up.response.ts` — SignUpResponse
- `libs/common-enum/src/auth/sign-up.enum.ts` — UserRole, UserStatus, CustomerStatus

Ejemplo para `payment/subscription`:
- `apps/api-gateway/src/app/payment/controllers/subscription.controller.ts`
- `apps/payment/src/app/subscription/` — `controllers/` + `use-cases/` + `subscription.module.ts`

Ejemplo para `crm/config-environment`:
- `apps/api-gateway/src/app/crm/controllers/config-environment.controller.ts`
- `apps/crm/src/app/config-environment/` — `controllers/` + `use-cases/` + `config-environment.module.ts`

Reglas:
- Un solo archivo `.dto.ts` / `.response.ts` / `.enum.ts` por feature — no archivos granulares por clase
- El nombre del archivo coincide exactamente con el nombre del folder del feature
- Al agregar un nuevo feature, crear los archivos correspondientes en libs

### Estructura de microservicio

Cada microservicio sigue esta estructura:

```
apps/<servicio>/src/
├── main.ts
├── <servicio>.module.ts         ConfigModule + LoggerModule + DatabaseModule + <Servicio>AppModule
├── app/
│   ├── <servicio>-app.module.ts
│   └── <feature>/               controllers/ + use-cases/ + <feature>.service.ts + <feature>.module.ts
├── proxies/                     (si el servicio llama a otros) proxies.module.ts + *.proxy.ts
├── config/
├── database/
│   ├── database.module.ts       @Global: forRootAsync + forFeature + repositories
│   ├── entities/
│   └── repositories/            (si hay repos custom)
└── exceptions/
```

Patrones del módulo base de BD:
- `DatabaseModule` es `@Global()` y exporta `TypeOrmModule` → los repos son inyectables en cualquier use-case sin imports en el módulo del feature
- `ProxiesModule` es `@Global()` → los proxies son inyectables sin imports adicionales
- Los proxies son transporte puro (sin wrapper methods) — los use-cases llaman `.request()` / `.emit()` directamente con el cmd

### Comunicación entre features (mismo microservicio)

Cuando un feature necesita lógica de otro feature **dentro del mismo microservicio**, la comunicación es vía **servicio exportado** — nunca importando use-cases ni controllers del otro feature.

**Patrón obligatorio:**

```
apps/<servicio>/src/app/<feature>/
├── controllers/          ← RPC/HTTP handlers; solo delegan a use-cases
├── use-cases/            ← lógica interna del feature; NUNCA se exportan
├── <feature>.service.ts  ← API pública del feature hacia otros features
└── <feature>.module.ts   ← exporta el service solo si otros features lo necesitan
```

Reglas:
- Los **use-cases son privados al feature** — solo los consume el controller RPC y el `<feature>.service.ts` del mismo módulo
- El **`<feature>.service.ts`** orquesta use-cases internos y expone métodos de alto nivel para otros features
- Un feature **importa el módulo** del otro feature únicamente para inyectar su service (`imports: [OtroFeatureModule]`)
- **Prohibido** importar use-cases, mappers o controllers de otro feature directamente
- **Prohibido** llamadas RPC/TCP entre features del mismo microservicio
- Si un feature no necesita ser consumido por otros, **no crea service** ni exporta nada del módulo

Ejemplo CRM:

```typescript
// custom-field.module.ts
@Module({
  providers: [CustomFieldService, CreateCustomFieldUseCase, ...],
  exports: [CustomFieldService],
})
export class CustomFieldModule {}

// custom-field.service.ts
@Injectable()
export class CustomFieldService {
  constructor(private readonly validateCustomFieldsUseCase: ValidateCustomFieldsUseCase) {}

  async validateForContact(values: Record<string, unknown>, existing?: Record<string, unknown>) {
    return this.validateCustomFieldsUseCase.execute({ entityType: CustomFieldEntityType.CONTACT, values, existing });
  }
}

// contact.module.ts
@Module({
  imports: [CustomFieldModule, CompanyModule, SuppressionListModule],
  providers: [CreateContactUseCase, ...],
})
export class ContactModule {}
```

**Migraciones:** una migración por feature en `database/migrations/`. Si un feature necesita columnas en tablas de otro feature (ej. `contacts.custom_fields`), esas columnas van en la migración del feature que las introduce — no se editan migraciones de features anteriores.


El CRM usa bases de datos separadas por tenant. No existe un único `DataSource` registrado en el DI — el `TenantConnectionManager` gestiona un LRU de hasta 200 `DataSource` activos.

El acceso a datos en use-cases de CRM se hace siempre mediante `TENANT_CONNECTION` (request-scoped): el factory resuelve el `DataSource` correcto a partir del `CustomerContext` antes de que el constructor del use-case se ejecute. Nunca pasar `customerId` manualmente.

**Patrón obligatorio para todo use-case en CRM:**

```typescript
@Injectable()
export class MiUseCase {
  constructor(private readonly tenantConnection: TenantConnection) {}

  async execute(dto: MiDto): Promise<MiResponse> {
    const repo = await this.tenantConnection.getRepository(MiEntity);
    // usar repo directamente
  }
}
```

- `TenantConnection` se importa de `apps/crm/src/database/tenant-connection`
- `getRepository()` es async — se llama dentro de `execute()` donde el `CustomerContext` ya está hidratado por `RpcContextInterceptor`
- El `DataSource` se cachea dentro de `TenantConnection` (REQUEST-scoped), así la resolución ocurre una sola vez por mensaje aunque se llame `getRepository()` varias veces
- No crear clases repository custom para CRM — el `Repository<T>` de TypeORM es suficiente
- Agregar `TenantConnection` en los `providers` del módulo del feature aunque `DatabaseModule` sea `@Global()` (NestJS exige que los REQUEST-scoped providers se declaren en el módulo que los usa)
- Nuevas entidades: agregar `*.entity.ts` en `database/entities/` y `timestamp-Nombre.ts` en `database/migrations/` — el `TenantConnectionManager` los detecta automáticamente por glob

### Exception filters — sin logging

Los filtros solo mapean excepciones a respuestas. El logging lo hacen los middlewares e interceptores.

### Proxies — aislamiento por módulo

Cada folder de `apps/api-gateway/src/app/<servicio>/` tiene exactamente un proxy propio. Un folder no importa ni usa el proxy de otro servicio.

## Comandos

```bash
pnpm run build                    # Compila todos los proyectos
pnpm run start:dev                # Inicia api-gateway en modo watch
nest start <nombre> --watch       # Inicia un servicio específico en modo watch
pnpm run lint                     # ESLint con auto-fix
pnpm run format                   # Prettier
npx tsc --noEmit                  # Type-check sin compilar
docker compose up loki grafana -d # Inicia Loki + Grafana
docker compose up -d              # Inicia toda la infraestructura
```

### Migraciones TypeORM

DataSource en `apps/<servicio>/src/database/data-source.ts`. Los scripts leen env vars del proceso — agnósticos al entorno.

**Local** — usar el Makefile (los contenedores ya tienen `env_file` configurado en docker-compose):

```bash
make migrate-all                                              # aplica auth + payment
make migrate-run      service=auth
make migrate-revert   service=auth
make migrate-generate service=auth    name=CreateUsersTable
make migrate-create   service=auth    name=SeedDefaultTiers

make migrate-run      service=payment
make migrate-generate service=payment name=CreateTiersTable
```

**Producción / CI** — las env vars las inyecta el runtime (K8s/Terraform):

```bash
pnpm run migration:auth:run
pnpm run migration:payment:run
```

Los archivos generados se guardan en `apps/<servicio>/src/database/migrations/`.

## Dependencias clave

| Paquete | Uso |
|---|---|
| `@nestjs/microservices` | Transporte TCP entre servicios |
| `@nestjs/config` + `joi` | Configuración tipada con validación de esquema |
| `@nestjs/mongoose` | ODM para MongoDB |
| `@nestjs/typeorm` + `pg` | ORM para PostgreSQL |
| `uuid` | Generación de IDs v7 (via `generateUuid()`) |
| `nestjs-pino` + `pino-loki` | Logging estructurado → Loki |
| `pino-pretty` | Logs legibles en consola (development) |
| `helmet` + `compression` | Seguridad y rendimiento HTTP (solo api-gateway) |
| `class-validator` + `class-transformer` | Validación y transformación de DTOs |
