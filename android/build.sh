#!/bin/sh
# Android ऐप (APK) बनाता है। Ubuntu: apt install aapt apksigner zipalign dalvik-exchange, और Java 17 या नया।
# ANDROID_JAR: Android SDK की android.jar (API 34: Ubuntu का aapt इससे नई नहीं पढ़ पाता)।
# KEY और KEYPASS: दस्तख़त की चाबी (PKCS12, नाम gaonsaathi)। चाबी रेपो में कभी न रखें; वह बदली तो पुराने ऐप पर नया नहीं चढ़ेगा।
# KEY न हो तो जाँच वाला ऐप बनता है: अस्थायी चाबी, और बाहर से जाँचने की छूट (debuggable)।
set -e
cd "$(dirname "$0")"
: "${ANDROID_JAR:?ANDROID_JAR chahiye}"
CODE=1 NAAM=1.0 OUT=${OUT:-build/gaon-saathi.apk}
rm -rf build; mkdir -p build/gen build/classes "$(dirname "$OUT")"
DEBUG=
if [ -z "$KEY" ]; then
  DEBUG=--debug-mode KEY=build/jaanch.p12 KEYPASS=jaanch-jaanch
  keytool -genkeypair -keystore $KEY -storetype PKCS12 -storepass $KEYPASS -alias gaonsaathi -keyalg RSA -keysize 2048 -validity 30 -dname CN=Jaanch
fi
aapt package -f -m -J build/gen -F build/app.zip -M AndroidManifest.xml -S res -A assets -I "$ANDROID_JAR" \
  --min-sdk-version 24 --target-sdk-version 35 --version-code $CODE --version-name $NAAM $DEBUG
javac -nowarn -encoding UTF-8 --release 8 -cp "$ANDROID_JAR" -d build/classes \
  build/gen/com/gaonsaathi/app/R.java src/com/gaonsaathi/app/*.java
dalvik-exchange --dex --min-sdk-version=24 --output=build/classes.dex build/classes
(cd build && aapt add app.zip classes.dex >/dev/null)
zipalign -f 4 build/app.zip build/aligned.apk
KEYPASS=$KEYPASS apksigner sign --ks "$KEY" --ks-key-alias gaonsaathi --ks-pass env:KEYPASS --out "$OUT" build/aligned.apk
apksigner verify --min-sdk-version 24 "$OUT"
ls -l "$OUT"
