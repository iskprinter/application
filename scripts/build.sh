#!/usr/bin/env bash

set -eu -o pipefail

rm -rf dist

# Backend
npx tsc --project ./backend/tsconfig.build.json

# Frontend
(
    set -eu -o pipefail
    cd frontend
    ../node_modules/.bin/ng build
)
