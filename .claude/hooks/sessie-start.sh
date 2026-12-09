#!/usr/bin/env bash
# SessionStart-hook van reviewplus-site en reviewplus-shop. Bron: setup/sessie-start.sh in AIOPLUS/reviewplus;
# een kopie staat in site en shop als .claude/hooks/sessie-start.sh.
# Alleen in cloud-chats (claude.ai/code): pakketten installeren en de instructies van Review Plus ophalen.
# Lokaal staat de thuisrepo al als ../CLAUDE.md naast de repo (C:\Users\jorda\ReviewPlus), dus dan doet dit script niets.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if [ -f package-lock.json ] && [ ! -d node_modules ]; then
  npm ci --no-audit --no-fund --loglevel=error >&2 || echo "npm ci mislukt; draai het zelf voor npm run check." >&2
fi

THUIS="$(dirname "$PWD")/reviewplus"
[ -d "$THUIS" ] || git clone -q --depth 1 https://github.com/AIOPLUS/reviewplus.git "$THUIS" 2>/dev/null

if [ -f "$THUIS/CLAUDE.md" ]; then
  echo "Instructies van Review Plus (repo AIOPLUS/reviewplus, opgehaald in $THUIS; ook docs/, besluiten.md en startprompts/ staan daar):"
  echo
  cat "$THUIS/CLAUDE.md"
else
  echo "Let op: de repo AIOPLUS/reviewplus (instructies) kon niet worden opgehaald. Meld dit aan Jordan: de Claude GitHub-app heeft waarschijnlijk geen toegang tot die privé repo."
  echo "Volg intussen: werk op een branch, draai npm run check, open een PR en merge pas na een groene check en Jordans akkoord. Werk in het Nederlands; Jordan is geen developer."
fi
exit 0
