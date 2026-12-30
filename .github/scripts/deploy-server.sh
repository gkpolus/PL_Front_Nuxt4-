#!/usr/bin/env bash
# Локальная выкладка витрины на сервере заказчика.
set -euo pipefail

cd /opt/shop_2025
git fetch origin
echo "server before: $(git rev-parse --short HEAD) tree $(git rev-parse 'HEAD^{tree}')"
echo "server origin: $(git rev-parse --short origin/main) tree $(git rev-parse 'origin/main^{tree}')"
git checkout -f -B main origin/main
echo "server after: $(git rev-parse --short HEAD) tree $(git rev-parse 'HEAD^{tree}')"

docker compose build
docker compose up -d --no-build --force-recreate

ok=0
for i in $(seq 40); do
  if curl -fsS -o /dev/null http://127.0.0.1:5045/; then
    ok=1
    break
  fi
  sleep 3
done
if [[ "$ok" -ne 1 ]]; then
  docker logs --tail 80 gk_polus_frontend || true
  echo "Фронт не ответил после выкладки" >&2
  exit 1
fi

docker ps --filter name=gk_polus_frontend --format '{{.Names}} | {{.Status}}'
curl -fsS -o /dev/null -w "front %{http_code}\n" http://127.0.0.1:5045/
echo "Фронт обновлён"
