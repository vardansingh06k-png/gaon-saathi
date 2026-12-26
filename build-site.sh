#!/bin/sh
# Public site ke liye sirf app ki files 'site' folder mein. Cloudflare ise chalati hai.
set -e
rm -rf site
mkdir site
cp gaon-saathi.html site/index.html
cp -r app.js anuvaad.js scene.js data lang mandi site/
