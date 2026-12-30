#!/usr/bin/env bash

set -eu -o pipefail

# Backend
jest --silent --coverage

# Frontend
ng test --coverage
