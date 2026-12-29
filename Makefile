PYTHON ?= python

.PHONY: verify test bootstrap hooks help

help:
	@echo "Available commands:"
	@echo "  make verify     - Run Python evidence harness/tests and current Node stage checks"
	@echo "  make test       - Alias to verify"
	@echo "  make bootstrap  - Interactive repository setup"
	@echo "  make hooks      - Install local git pre-push hook"

verify:
	$(PYTHON) scripts/harness.py
	$(PYTHON) -m unittest discover -s tests -v
	pnpm typecheck
	pnpm test:core
	pnpm test:default-loop
	pnpm test:optional-plugins

test: verify

bootstrap:
	$(PYTHON) scripts/bootstrap.py

hooks:
	$(PYTHON) scripts/install-hooks.py
