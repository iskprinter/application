#!/usr/bin/env bash

set -eu -o pipefail

# rm -rf dist

# # Frontend
# (
#     set -eu -o pipefail
#     cd frontend
#     ../node_modules/.bin/ng build --output-path ../dist
#     ../node_modules/.bin/ng build --output-path ../dist  --watch &
# )

# Backend
# Compile once up front so that dist/app.js exists before node starts,
# then recompile on change; node --watch restarts when any loaded file in dist/ changes.
npx tsc --project ./backend/tsconfig.build.json
npx tsc \
    --preserveWatchOutput \
    --project ./backend/tsconfig.build.json \
    --watch \
    &
node \
    --enable-source-maps dist/app.js \
    --watch \
    &

wait
