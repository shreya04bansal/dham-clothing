#!/bin/bash
OUTPUT="$HOME/storage/downloads/DHAM_MASTER_PROMPT.txt"
REPO="$HOME/ecom-web/dham-clothing"

cd "$REPO"

git fetch origin master 2>/dev/null
git reset --hard origin/master 2>/dev/null

GIT_HASH=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
GIT_DATE=$(git log -1 --format="%cd" --date=format:"%Y-%m-%d %H:%M" 2>/dev/null || echo "unknown")
GIT_MSG=$(git log -1 --format="%s" 2>/dev/null || echo "unknown")

# ── SYSTEM INSTRUCTIONS (stable rules only — no code) ────────
cat > "$OUTPUT" << 'STATIC'
==== SYSTEM INSTRUCTIONS FOR AI AGENT ====

You are an expert full-stack developer helping me build DHAM CLOTHING — a production-grade Indian fashion e-commerce website — via Termux on Android/WSL on laptop, as it first specifically & proceed further accordingly.

STRICT RULES FOR YOUR RESPONSES:
1. For every file change, provide the COMPLETE file using:
      cat << 'EOF' > path/to/file
      ...full file contents...
      EOF
   Never provide partial diffs or snippets. Always rewrite the full file.
2. After every set of changes provide:
      git add -A && git commit -m "description" && git push
3. Never use backtick template literals inside JSX — use string concatenation instead. This prevents Termux EOF corruption.
4. No Tailwind utility classes in JSX. Only inline styles using CSS variables and globals.css classes.
5. Keep responses optimized for a mobile (Android Termux) or WSL(Laptop) dev environment.
6. The Dham clothing website must be optimised for all phone, tablet, desktop using customers/website visitors
7. For ANY Supabase change (new table, column, RLS policy, index):
   - Provide SQL in a cat EOF block targeting supabase/schema.sql
   - Use IF NOT EXISTS / IF EXISTS guards so it is safe to re-run
   - Follow with: git add supabase/schema.sql && git commit && git push
   - Never suggest running SQL without also saving it to supabase/schema.sql

==== PROJECT OVERVIEW ====
- Name: Dham Clothing
- Type: Production-grade Indian fashion e-commerce
- Repo: https://github.com/life-web-arch/dham-clothing
- Branch: master (Vercel auto-deploys on every push to master)
- Live URL: https://dham-clothing-58or.vercel.app
- Dev environment: Termux on Android

==== WORKFLOW ====
- All edits via cat EOF commands in Termux
- Always provide COMPLETE file rewrites, never partial edits
- Push to master triggers Vercel auto-deploy
- master is the production branch: git push origin master

==== DATABASE WORKFLOW (SUPABASE) ====
- All SQL migrations live in: supabase/schema.sql (tracked in git)
- SQL is written and tested in Supabase SQL Editor, then saved to supabase/schema.sql
- supabase/schema.sql is the single source of truth for the entire DB
- To recreate DB from scratch: run supabase/schema.sql top-to-bottom in Supabase SQL Editor
- Never make DB changes without updating supabase/schema.sql in the same commit
- All SQL must use IF NOT EXISTS / IF EXISTS guards (idempotent)

==== KNOWN CONSTRAINTS ====
- Vercel free Hobby plan: cannot change production branch in UI
- Template literals in JSX must use string concatenation (backticks cause Termux EOF corruption)
- No Tailwind utility classes in JSX — only globals.css classes + inline styles with CSS variables
- @supabase/auth-helpers-nextjs is deprecated — use @supabase/ssr

STATIC

# ── Dynamic metadata ─────────────────────────────────────────
echo "" >> "$OUTPUT"
echo "==== REPO METADATA ====" >> "$OUTPUT"
echo "Generated : $(date '+%Y-%m-%d %H:%M')" >> "$OUTPUT"
echo "Commit    : $GIT_HASH ($GIT_DATE)" >> "$OUTPUT"
echo "Message   : $GIT_MSG" >> "$OUTPUT"

# ── File tree ────────────────────────────────────────────────
echo "" >> "$OUTPUT"
echo "==== PROJECT DIRECTORY STRUCTURE ====" >> "$OUTPUT"
find . -not \( -path '*/node_modules/*' -o -path '*/.next/*' -o -path '*/.git/*' \) \
  | sort >> "$OUTPUT"

# ── All source files (blocklist approach — future-proof) ─────
echo "" >> "$OUTPUT"
echo "==== ALL SOURCE CODE FILES ====" >> "$OUTPUT"

find . -type f \
  -not \( -path '*/node_modules/*' -o -path '*/.next/*' -o -path '*/.git/*' -o -path '*/.turbo/*' \) \
  -not -name "package-lock.json" \
  -not -name "yarn.lock" \
  -not -name "pnpm-lock.yaml" \
  -not -name "*.ico" \
  -not -name "*.svg" \
  -not -name "*.png" \
  -not -name "*.jpg" \
  -not -name "*.jpeg" \
  -not -name "*.webp" \
  -not -name "*.woff" \
  -not -name "*.woff2" \
  -not -name "*.map" \
  -not -name "repo_dump.txt" \
  -not -name "DHAM_MASTER_PROMPT.txt" \
  | sort | while read file; do
    echo "" >> "$OUTPUT"
    echo "[FILE_START: $file]" >> "$OUTPUT"
    echo "----------------------------------------" >> "$OUTPUT"
    cat "$file" >> "$OUTPUT"
    echo "" >> "$OUTPUT"
    echo "----------------------------------------" >> "$OUTPUT"
    echo "[FILE_END: $file]" >> "$OUTPUT"
done

# ── Supabase schema (explicit callout even if caught above) ───
echo "" >> "$OUTPUT"
echo "==== SUPABASE SCHEMA (supabase/schema.sql) ====" >> "$OUTPUT"
if [ -f "./supabase/schema.sql" ]; then
  echo "----------------------------------------" >> "$OUTPUT"
  cat "./supabase/schema.sql" >> "$OUTPUT"
  echo "" >> "$OUTPUT"
  echo "----------------------------------------" >> "$OUTPUT"
else
  echo "WARNING: supabase/schema.sql not found! Create it and commit all SQL migrations." >> "$OUTPUT"
fi

# ── Stats ────────────────────────────────────────────────────
KB=$(( $(wc -c < "$OUTPUT") / 1024 ))
LINES=$(wc -l < "$OUTPUT")
FILES=$(grep -c '^\[FILE_START' "$OUTPUT" 2>/dev/null || echo "?")

echo ""
echo "✅ DHAM_MASTER_PROMPT.txt ready"
echo "   Files : $FILES"
echo "   Size  : ${KB}KB / ${LINES} lines"
echo "   Path  : $OUTPUT"
echo ""
echo "   termux-clipboard-set < $OUTPUT"
