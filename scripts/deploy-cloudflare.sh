#!/usr/bin/env bash
# Deploy situs ke Cloudflare Pages dan pasang domain.
# Butuh token dengan izin: Account > Cloudflare Pages: Edit, Zone > DNS: Edit,
# Zone > Zone: Read.

set -euo pipefail

ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-014a59993520e7ad27b381b57936f90b}"
PROJECT="${PAGES_PROJECT:-yogasbikershop}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ -z "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  if [[ -s /tmp/opencode/cloudflare-token ]]; then
    CLOUDFLARE_API_TOKEN="$(tr -d '[:space:]' < /tmp/opencode/cloudflare-token)"
  else
    echo "Token tidak ditemukan. Isi /tmp/opencode/cloudflare-token atau set CLOUDFLARE_API_TOKEN." >&2
    exit 1
  fi
fi
export CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID="$ACCOUNT_ID"

api() {
  curl -sS -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" "$@"
}

echo "== Cek token =="
api "https://api.cloudflare.com/client/v4/user/tokens/verify" |
  python3 -c 'import json,sys; d=json.load(sys.stdin); print("token:", "valid" if d.get("success") else d.get("errors"))'

echo "== Cek project Pages =="
status="$(api -o /tmp/opencode/pages-project.json -w '%{http_code}' \
  "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/$PROJECT")"
if [[ "$status" == "404" ]]; then
  echo "Project belum ada, membuat $PROJECT..."
  api -X POST -H 'Content-Type: application/json' \
    --data "{\"name\":\"$PROJECT\",\"production_branch\":\"main\"}" \
    "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects" |
    python3 -c 'import json,sys; d=json.load(sys.stdin); print("create:", d.get("success"), d.get("errors"))'
else
  echo "Project sudah ada (HTTP $status)."
fi

echo "== Build =="
cd "$ROOT"
npm run build

echo "== Deploy =="
npx --yes wrangler@4 pages deploy dist --project-name="$PROJECT" --branch=main

echo "== Pasang domain =="
for domain in yogasbikershop.com www.yogasbikershop.com; do
  api -X POST -H 'Content-Type: application/json' --data "{\"name\":\"$domain\"}" \
    "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/pages/projects/$PROJECT/domains" |
    python3 -c "import json,sys; d=json.load(sys.stdin); print('$domain:', d.get('success'), (d.get('result') or {}).get('status'), d.get('errors'))"
done

echo
echo "Selesai. Kalau zone belum aktif, ubah nameserver registrar ke:"
echo "  amy.ns.cloudflare.com"
echo "  robert.ns.cloudflare.com"
