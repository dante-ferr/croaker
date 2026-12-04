.PHONY: run up down logs seed clean

# Build and start Croaker + MongoDB (foreground). Open http://localhost:3000/new
run:
	docker compose up --build

# Same, detached
up:
	docker compose up --build -d

logs:
	docker compose logs -f app

# Re-run the demo seed (no-op if users already exist)
seed:
	docker compose run --rm seed

down:
	docker compose down

# Stop and delete the database volume and the locally built image
clean:
	docker compose down -v --rmi local
