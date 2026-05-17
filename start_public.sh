#!/usr/bin/env bash
set -euo pipefail
: "${SITE_ADMIN_TOKEN:?Set SITE_ADMIN_TOKEN before starting the public server}"
npm run site
