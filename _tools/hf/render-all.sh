#!/bin/sh
L="C:/Users/ramak/.claude/skills/hyperframes/scripts/plugin-cli.mjs"
HF="C:/Users/ramak/OneDrive/Desktop/my-saas/portfolio/_tools/hf"
for v in "$@"; do
  for p in ${PROJECTS:-kollywood-games ironforge urbanbites kari-motors invoice-system}; do
    mkdir -p "$HF/out/$p"
    case $v in full) n=full.mp4;; mobile) n=full-mobile.mp4;; preview) n=preview.mp4;; preview-mobile) n=preview-mobile.mp4;; esac
    (cd "$HF/projects/$p/$v" && node "$L" render . -o "$HF/out/$p/$n" --quality looks --video-frame-format png --skill=hyperframes --quiet) && echo "done $p $v" || echo "FAIL $p $v"
  done
done
