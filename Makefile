.PHONY: help deploy dev test lint check server-build server-run server-test

SERVER = root@buildtall.systems
DEPLOY_PATH = /var/www/combat.buildtall.systems
NIX_RUN = nix develop --command

help:
	@echo "Available targets:"
	@echo "  dev          - Run local development server"
	@echo "  test         - Run unit tests via bun"
	@echo "  lint         - Run biome linter"
	@echo "  check        - Run lint + test"
	@echo "  server-build - Build Go server binary"
	@echo "  server-run   - Run Go server locally"
	@echo "  server-test  - Run Go server tests"
	@echo "  deploy       - Deploy static files to production"

dev:
	python3 -m http.server 8000

test:
	$(NIX_RUN) bun test

lint:
	$(NIX_RUN) biome check js/

check: lint test

server-build:
	cd server && $(NIX_RUN) go build -o ../tmp/combat-server ./cmd/combat

server-run: server-build
	./tmp/combat-server serve

server-test:
	cd server && $(NIX_RUN) go test ./...

deploy:
	rsync -avz --delete \
		--exclude '.git' \
		--exclude 'ai' \
		--exclude 'test' \
		--exclude 'biome.json' \
		--exclude 'tmp' \
		--exclude 'server' \
		--exclude 'Makefile' \
		--exclude '.gitignore' \
		./ $(SERVER):$(DEPLOY_PATH)/
