#!/bin/sh
# gaon-saathi.apk banati hai. App ka naya roop site se apne-aap aata hai, isliye yeh sirf 'android' folder badalne par chalani hai.
# Ubuntu: apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk
# Chaabi repo mein kabhi nahi: KEY=/raasta/gaon-saathi.jks KEYPASS=... sh android/build-apk.sh
# Badlaav par AndroidManifest.xml mein versionCode badhayein, aur chaabi WAHI rakhein, warna purane phone par update nahi lagega.
set -e
: "${KEY:?}" "${KEYPASS:?}"; export KEYPASS
JAR=${JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
KEY=$(realpath "$KEY"); JAR=$(realpath "$JAR")
cd "$(dirname "$0")"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
aapt2 compile --dir res -o "$T/res.zip"
aapt2 link -I "$JAR" --manifest AndroidManifest.xml -o "$T/a.apk" "$T/res.zip"
mkdir "$T/c"
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$JAR" -d "$T/c" $(find src -name '*.java')
dalvik-exchange --dex --min-sdk-version=23 --output="$T/classes.dex" "$T/c"
(cd "$T" && zip -q a.apk classes.dex)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KEY" --ks-pass env:KEYPASS --out ../gaon-saathi.apk "$T/b.apk"
rm -f ../gaon-saathi.apk.idsig
apksigner verify --print-certs ../gaon-saathi.apk
