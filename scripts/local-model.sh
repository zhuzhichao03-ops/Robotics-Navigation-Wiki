#!/usr/bin/env bash
set -euo pipefail
# No mounts, repository secrets or workflow token inside the container.
docker run -d --name research-model -p 127.0.0.1:11434:11434 -e OLLAMA_CONTEXT_LENGTH=6144 ollama/ollama:latest
# The Docker port can accept and reset a connection before Ollama binds.
for attempt in {1..30}; do
  if curl -fsS --max-time 3 http://127.0.0.1:11434/api/version; then
    model=$(node -p "require('./data/research.json').model")
    docker exec research-model ollama pull "$model"
    docker exec research-model ollama show "$model"
    exit 0
  fi
  sleep 2
done
docker logs --tail 15 research-model
exit 1
