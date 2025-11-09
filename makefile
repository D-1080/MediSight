
### Makefile (root) — convenience
```makefile
.PHONY: up down build logs restart fmt lint test

up:
\tdocker compose -f infra/docker/docker-compose.yml up -d

down:
\tdocker compose -f infra/docker/docker-compose.yml down -v

build:
\tdocker compose -f infra/docker/docker-compose.yml build

logs:
\tdocker compose -f infra/docker/docker-compose.yml logs -f --tail=200

restart: down up

fmt:
\t@echo "Format (Python + JS) — placeholders until toolchains are added"

lint:
\t@echo "Lint (Python + JS) — placeholders until toolchains are added"

test:
\t@echo "Tests (Python + JS) — placeholders until toolchains are added"
