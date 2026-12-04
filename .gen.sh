#!/bin/bash
# usage: gen.sh file "prompt" ratio ...
S="Premium Indian ethnic fashion editorial photograph, beautiful Indian woman model, soft warm studio light, ivory and warm beige backdrop, luxurious, high resolution, no text, no logo."
while [ $# -gt 0 ]; do
  f=$1; p=$2; r=$3; shift 3
  [ -f public/images/$f.jpg ] && continue
  lovable image generate --prompt "$p. $S" --aspect-ratio $r --out public/images/$f.jpg || echo "FAILED $f"
done
