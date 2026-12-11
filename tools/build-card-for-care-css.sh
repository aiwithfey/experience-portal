#!/bin/sh
# Rebuilds card-for-care/tailwind.css from the classes used in card-for-care/index.html.
# Run from the repo root after changing Tailwind classes on that page:  sh tools/build-card-for-care-css.sh
set -e
TMP=$(mktemp -d)
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > "$TMP/in.css"
head -2 card-for-care/tailwind.css > "$TMP/header.txt"
npx --yes tailwindcss@3.4.19 -i "$TMP/in.css" --content card-for-care/index.html --minify -o "$TMP/out.css"
cat "$TMP/header.txt" "$TMP/out.css" > card-for-care/tailwind.css
rm -rf "$TMP"
