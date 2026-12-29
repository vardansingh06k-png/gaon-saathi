#!/bin/sh
# Public site ke liye sirf app ki files 'site' folder mein. Cloudflare ise chalati hai.
set -e
rm -rf site
mkdir site
cp gaon-saathi.html site/index.html
cp 404.html sw.js manifest.webmanifest icon-192.png icon-512.png download.html gaon-saathi.apk _headers site/
cp -r app.js anuvaad.js scene.js data lang mandi site/
cp -r .well-known site/
