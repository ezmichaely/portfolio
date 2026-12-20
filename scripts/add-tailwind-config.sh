#!/bin/sh
# usage: scripts/add-tailwind-config.sh vN  -> prepend @config to every css file in that version that uses tailwind directives/@apply
V=$1
find "src/versions/$V" -name '*.css' | while read f; do
  grep -q '^@config' "$f" && continue
  if grep -qE '@apply|@tailwind|theme\(|@screen' "$f"; then
    rel=$(python3 -c "import os,sys;print(os.path.relpath('src/versions/$V/tailwind.config.ts', os.path.dirname(sys.argv[1])))" "$f")
    printf '@config "%s";\n' "$rel" | cat - "$f" > /tmp/_c && mv /tmp/_c "$f"
  fi
done
