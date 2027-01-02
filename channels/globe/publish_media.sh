#!/bin/bash
# publish_media.sh [--rm name]... <file>[:name]...   Temporary public hosting for the upload prompt.
# Files live on the branch `media`, which always has ONE commit without history (main stays small).
# URL: https://raw.githubusercontent.com/scaryhistory27-svg/shorts-media/media/<name>
set -e; cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
export GIT_INDEX_FILE=$(mktemp -u); trap 'rm -f "$GIT_INDEX_FILE"' EXIT
if git fetch -q --depth 1 origin media 2>/dev/null; then OLD=$(git rev-parse FETCH_HEAD); git read-tree "$OLD"; else OLD=; git read-tree --empty; fi
while [ $# -gt 0 ]; do
  if [ "$1" = --rm ]; then git update-index --force-remove "$2"; shift 2; continue; fi
  f=${1%%:*}; n=${1#*:}; [ "$n" = "$1" ] && n=$(basename "$f")
  [ "$(stat -c %s "$f")" -lt 95000000 ] || { echo "too big: $f"; exit 1; }
  git update-index --add --cacheinfo "100644,$(git hash-object -w "$f"),$n"; shift
done
C=$(git -c user.name=scaryhistory27-svg -c user.email=scaryhistory27-svg@users.noreply.github.com commit-tree "$(git write-tree)" -m "temporary media")
git push -q --force-with-lease=refs/heads/media:$OLD origin "$C:refs/heads/media"
[ "$(git ls-remote origin refs/heads/media | cut -f1)" = "$C" ] && git ls-tree -r --name-only "$C" | sed 's#^#https://raw.githubusercontent.com/scaryhistory27-svg/shorts-media/media/#'
