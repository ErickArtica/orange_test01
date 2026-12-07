#!/usr/bin/env bash
set -euo pipefail

: "${ORANGEHRM_DB_PASSWORD:?Set a database password for the isolated lab}"
: "${ORANGEHRM_USERNAME:?Set a synthetic administrator username}"
: "${ORANGEHRM_PASSWORD:?Set a synthetic administrator password}"

compose=(docker compose --project-name orangeqa-ci -f compose.qa.yml)
base_url="http://127.0.0.1:${ORANGEHRM_LAB_PORT:-18765}/web/index.php"
app_database_password="$(openssl rand -hex 16)"
if [[ "${GITHUB_ACTIONS:-}" == true ]]; then
  printf '::add-mask::%s\n' "$app_database_password"
fi

"${compose[@]}" up -d --wait

# Answer the prompts from the installer shipped with the pinned 5.9.1 image.
printf '%s\n' \
  'y' 'db' '' 'orangeqa' 'root' "$ORANGEHRM_DB_PASSWORD" \
  'n' 'orangeqa' "$app_database_password" 'n' \
  'Orange QA Lab' 'peru' '' '' '' \
  'Portfolio' 'Admin' 'qa-admin@example.test' '' \
  "$ORANGEHRM_USERNAME" "$ORANGEHRM_PASSWORD" "$ORANGEHRM_PASSWORD" \
  'n' 'y' |
  "${compose[@]}" exec -T --user www-data web \
    php installer/console install:on-new-database "--baseUrl=$base_url"

status="$(curl --fail --silent --show-error --retry 6 --retry-connrefused --write-out '%{http_code}' "$base_url/auth/login" | tail -c 3)"
test "$status" = 200
