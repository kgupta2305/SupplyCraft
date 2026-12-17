#!/bin/sh
# Builds the website for Cloudflare Pages: copies only the files players need into dist/.
# The design document, pitch deck and other repo files stay out of the website.
# Cloudflare Pages settings: build command "sh build-site.sh", build output directory "dist".
set -e
rm -rf dist
mkdir dist
cp index.html teacher.html sw.js manifest.webmanifest \
   icon-192.png icon-512.png apple-touch-icon.png og-image.png \
   LICENSE NOTICE FONTS-OFL.txt \
   dist/
echo "Built dist/ with $(ls dist | wc -l) files"
