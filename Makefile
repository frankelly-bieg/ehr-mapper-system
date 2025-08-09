PROJECT_NAME = ehr-mapper-system
DEV_COMPOSE = docker/development/docker-compose.yml
DEV_CMD = docker-compose -f $(DEV_COMPOSE) --project-name $(PROJECT_NAME)

dev:
	$(DEV_CMD) up --build

stop:
	$(DEV_CMD) down	

build:
	$(DEV_CMD) build

logs:
	$(DEV_CMD) logs -f

# npm install inside fe container
fe-install:
	$(DEV_CMD) exec ehr-fe npm install

be-install:
	$(DEV_CMD) exec ehr-be npm install

prisma-generate:
	$(DEV_CMD) exec ehr-be npx prisma generate

prisma-seed:
	$(DEV_CMD) exec ehr-be npx ts-node prisma/seed.ts

prisma-studio:
	$(DEV_CMD) exec ehr-be npx prisma studio
