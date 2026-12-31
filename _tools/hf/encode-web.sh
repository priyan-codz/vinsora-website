#!/bin/sh
HF="C:/Users/ramak/OneDrive/Desktop/my-saas/portfolio/_tools/hf"
for p in ${PROJECTS:-kollywood-games ironforge urbanbites kari-motors invoice-system}; do
  I="$HF/out/$p"; O="$HF/out/web/$p"; mkdir -p "$O"
  for n in full full-mobile; do
    ffmpeg -y -loglevel error -i "$I/$n.mp4" -c:v libx264 -preset slow -crf 23 -maxrate 2500k -bufsize 5000k -pix_fmt yuv420p -af "volume=2.5dB,alimiter=limit=0.75:level=false" -c:a aac -b:a 96k -movflags +faststart "$O/$n.mp4"
  done
  for n in preview preview-mobile; do
    ffmpeg -y -loglevel error -i "$I/$n.mp4" -c:v libx264 -preset slow -crf 25 -maxrate 1800k -bufsize 3600k -pix_fmt yuv420p -an -movflags +faststart "$O/$n.mp4"
  done
  ffmpeg -y -loglevel error -ss ${PT:-2.4} -i "$I/full.mp4" -frames:v 1 -q:v 3 "$O/poster.jpg"
  ffmpeg -y -loglevel error -ss 2.4 -i "$I/full-mobile.mp4" -frames:v 1 -q:v 3 "$O/poster-mobile.jpg"
  echo "web $p"
done
