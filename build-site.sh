#!/bin/sh
# Public site ke liye sirf app ki files 'site' folder mein. Hosting (Cloudflare Pages) ise chalati hai.
set -e
rm -rf site
mkdir site
cp gaon-saathi.html site/index.html
cp -r app.js scene.js data lang mandi site/
