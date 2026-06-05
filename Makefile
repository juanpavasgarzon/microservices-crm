DC = docker compose

.PHONY: up down logs migrate-run migrate-revert migrate-generate migrate-create migrate-all

up:
	@$(DC) up -d

down:
	@$(DC) down

logs:
	@$(DC) logs -f

migrate-run:
ifndef service
	$(error Uso: make migrate-run service=auth)
endif
	@$(DC) exec $(service) pnpm run migration:$(service):run

migrate-revert:
ifndef service
	$(error Uso: make migrate-revert service=auth)
endif
	@$(DC) exec $(service) pnpm run migration:$(service):revert

migrate-generate:
ifndef service
	$(error Uso: make migrate-generate service=auth name=MigrationName)
endif
ifndef name
	$(error Uso: make migrate-generate service=auth name=MigrationName)
endif
	@$(DC) exec $(service) pnpm run migration:$(service):generate --name=$(name)

migrate-create:
ifndef service
	$(error Uso: make migrate-create service=auth name=MigrationName)
endif
ifndef name
	$(error Uso: make migrate-create service=auth name=MigrationName)
endif
	@$(DC) exec $(service) pnpm run migration:$(service):create --name=$(name)

migrate-all:
	@$(MAKE) migrate-run service=auth
	@$(MAKE) migrate-run service=payment
