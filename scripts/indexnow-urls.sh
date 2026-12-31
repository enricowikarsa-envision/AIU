#!/usr/bin/env bash
# Reads changed file paths (one per line) on stdin and prints the www.aiuna.id URLs
# to send to IndexNow: blog articles (EN /blog/<slug>, ID /id/blog/<slug>), the two
# blog indexes when an article changed, and /llms.txt. Draft articles are skipped.
set -euo pipefail
base="https://www.aiuna.id"
blog=0
while IFS= read -r f; do
  case "$f" in
    src/content/blog/en/*.md|src/content/blog/en/*.mdx|src/content/blog/id/*.md|src/content/blog/id/*.mdx)
      if [ -f "$f" ] && grep -Eq '^draft:[[:space:]]*true' "$f"; then continue; fi
      slug=$(basename "$f"); slug="${slug%.*}"
      case "$f" in src/content/blog/en/*) echo "$base/blog/$slug";; *) echo "$base/id/blog/$slug";; esac
      blog=1 ;;
    public/llms.txt) echo "$base/llms.txt" ;;
  esac
done
if [ "$blog" = 1 ]; then echo "$base/blog"; echo "$base/id/blog"; fi
