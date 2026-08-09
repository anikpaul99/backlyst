.PHONY: Carmasearch infrastructure

# ---------- Global Infrastructure ---------- #
push:
	@echo "🚀 Building Production Environment"
	docker compose -f infrastructure/docker-compose.yaml --profile prod push
prod:
	@echo "🚀 Starting Production Environment"
	docker compose -f infrastructure/docker-compose.yaml --profile prod up -d
down:
	@echo "🚀 Stopping Production Environment"
	docker compose -f infrastructure/docker-compose.yaml --profile prod down
clear:
	@echo "🚀 Clearing Production Environment"
	docker compose system prune -f

# ---------- Infra ----------
prod-build:
	@echo "🚀 Building Production Environment"
	@echo "🚀 Building Admin Dashboard"
	docker compose -f admin-dashboard/docker-compose.yaml --profile prod build
	@echo "🚀 Building Backend"
	docker compose -f backend/docker-compose.yaml --profile prod build
	@echo "🚀 Building Frontend"
	docker compose -f frontend/docker-compose.yaml --profile prod build

prod-down:
	docker compose --profile prod down

docker-dev:
	docker compose --profile dev up -d
prod-up:
	docker compose --profile prod up -d
prod-push:
	@echo "🚀 Pushing Production Environment"
	docker compose -f admin-dashboard/docker-compose.yaml --profile prod push
	docker compose -f backend/docker-compose.yaml --profile prod push
	docker compose -f frontend/docker-compose.yaml --profile prod push

frontend-push:
	docker compose --profile frontend build --no-cache
	docker compose --profile frontend push
# ---------- Apps ----------

admin-%:
	$(MAKE) -C ./admin-dashboard $*

backend-%:
	$(MAKE) -C ./backend $*

client-%:
	$(MAKE) -C ./frontend $*
