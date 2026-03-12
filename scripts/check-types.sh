#!/bin/bash

npm run generate-types

if ! git diff --exit-code types; then
  echo ""
  echo "⚠️ Directus schema changed."
  echo "TypeScript types were regenerated."
  echo "Review changes in /types before committing."
  exit 1
fi