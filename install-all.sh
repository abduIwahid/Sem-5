#!/usr/bin/env bash
# One-time setup for the Sem-5 repo.
# Run this ONCE after cloning:  bash install-all.sh
# It runs `npm install` in every project folder that has a package.json.
# It never enters node_modules, and projects that are already installed
# (node_modules present) are skipped.
# After that, just run `node server.js` inside any project folder.

set -u
cd "$(dirname "$0")"

if ! command -v npm >/dev/null 2>&1; then
  echo "ERROR: npm was not found on this computer."
  echo "Install Node.js (LTS) first from https://nodejs.org and run this script again."
  exit 1
fi

echo "Node $(node --version) / npm $(npm --version)"
echo "Installing dependencies for every project (one-time only)..."
echo

FAILED=0
COUNT=0
SKIPPED=0
while IFS= read -r pkg; do
  dir=$(dirname "$pkg")
  if [ -d "$dir/node_modules" ]; then
    SKIPPED=$((SKIPPED + 1))
    echo "SKIP already installed: $dir"
    continue
  fi
  COUNT=$((COUNT + 1))
  echo "------------------------------------------------------------"
  echo "[$COUNT] $dir"
  if ( cd "$dir" && npm install ); then
    echo "OK: $dir"
  else
    echo "FAILED: $dir"
    FAILED=$((FAILED + 1))
  fi
done < <(find . -name node_modules -prune -o -name package.json -print | sort)

echo "------------------------------------------------------------"
if [ "$FAILED" -eq 0 ]; then
  echo "DONE. $COUNT projects installed, $SKIPPED already installed and skipped."
  echo "From now on, just run:  node server.js   inside any project folder."
else
  echo "DONE WITH ERRORS: $FAILED of $COUNT projects failed to install."
  echo "Check the messages above, fix the issue, and run this script again."
  exit 1
fi
