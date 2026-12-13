#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"

TETRIS_REPO_DIR="${TETRIS_REPO_DIR:-${ROOT_DIR}/../tetris-clone-frp}"
TETRIS_REPO_URL="${TETRIS_REPO_URL:-git@github.com:MiltonCastilloG/tetris-clone-frp.git}"
TETRIS_REPO_BRANCH="${TETRIS_REPO_BRANCH:-v2}"
TARGET_DIR="${ROOT_DIR}/public/tetris-app"

TMP_DIR=""
cleanup() {
  if [[ -n "${TMP_DIR}" && -d "${TMP_DIR}" ]]; then
    rm -rf "${TMP_DIR}"
  fi
}
trap cleanup EXIT

if [[ -d "${TETRIS_REPO_DIR}" && -f "${TETRIS_REPO_DIR}/scripts/export-static.mjs" ]]; then
  SOURCE_DIR="$(cd "${TETRIS_REPO_DIR}" && pwd)"
  echo "Using local tetris-clone-frp repo at ${SOURCE_DIR}"
else
  TMP_DIR="$(mktemp -d)"
  SOURCE_DIR="${TMP_DIR}/tetris-clone-frp"
  echo "Cloning ${TETRIS_REPO_URL} (branch: ${TETRIS_REPO_BRANCH})..."
  git clone --depth 1 --branch "${TETRIS_REPO_BRANCH}" "${TETRIS_REPO_URL}" "${SOURCE_DIR}"
fi

echo "Running static export in ${SOURCE_DIR}..."
node "${SOURCE_DIR}/scripts/export-static.mjs"

if [[ ! -f "${SOURCE_DIR}/dist-static/index.html" ]]; then
  echo "Error: Expected ${SOURCE_DIR}/dist-static/index.html after static export." >&2
  exit 1
fi

echo "Syncing static bundle to ${TARGET_DIR}..."
rm -rf "${TARGET_DIR}"
mkdir -p "${TARGET_DIR}"
cp -R "${SOURCE_DIR}/dist-static/." "${TARGET_DIR}/"

if git -C "${SOURCE_DIR}" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  COMMIT_SHA="$(git -C "${SOURCE_DIR}" rev-parse --short HEAD)"
  if [[ -n "$(git -C "${SOURCE_DIR}" status --porcelain -- public scripts/export-static.mjs)" ]]; then
    COMMIT_SHA="${COMMIT_SHA}-dirty"
  fi
  printf '%s\n' "${COMMIT_SHA}" > "${TARGET_DIR}/.source-commit"
  echo "Recorded source commit: ${COMMIT_SHA}"
fi

echo "Tetris static bundle updated in ${TARGET_DIR}."
