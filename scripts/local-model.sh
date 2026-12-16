#!/usr/bin/env bash
set -eu
# The model container receives neither repository files nor the workflow token.
docker run -d --name research-model -p 127.0.0.1:11434:11434 -e OLLAMA_CONTEXT_LENGTH=6144 ollama/ollama:latest
curl --retry 10 --retry-connrefused --retry-delay 2 -fsS http://127.0.0.1:11434/api/version
docker exec research-model ollama pull "$(node -p "require('./data/research.json').model")"
