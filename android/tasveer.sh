#!/bin/sh
# जाँच की एक तस्वीर GitHub की सूचनाओं में, base64 के टुकड़ों में (एक सूचना में 4 KB, एक step में 10)
f=jaanch/$1.png; [ -f "$f" ] || exit 0
q=60; while cwebp -quiet -resize 480 0 -q $q "$f" -o /tmp/x.webp && [ "$(wc -c </tmp/x.webp)" -gt 29000 ] && [ $q -gt 5 ]; do q=$((q-10)); done
base64 -w4000 /tmp/x.webp | awk -v n="$1" '{printf "::notice title=tasveer %s %02d::%s\n",n,NR,$0}'
