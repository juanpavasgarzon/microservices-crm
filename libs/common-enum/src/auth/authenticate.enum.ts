export enum AuthScheme {
  BEARER = 'bearer',
  API_KEY = 'api_key',
}

export enum AuthStrategy {
  JWT_DEFAULT = 'jwt-default',
  API_KEY = 'api-key',
}

export enum JwtTokenType {
  ACCESS = 'access',
  REFRESH = 'refresh',
}
