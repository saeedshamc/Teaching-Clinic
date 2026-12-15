#!/usr/bin/env bash
# verify-setup.sh — چک‌لیست خودکار بررسی نصب محیط اندروید
# این اسکریپت مسیرهای رایج را چک می‌کند. روی Windows Git Bash / Linux / macOS کار می‌کند.

set -u
PASS=0; FAIL=0

ok()   { echo "  [OK]   $1"; PASS=$((PASS+1)); }
bad()  { echo "  [FAIL] $1"; FAIL=$((FAIL+1)); }
info() { echo "  [INFO] $1"; }

check_cmd() {
  if command -v "$1" >/dev/null 2>&1; then ok "$1 → $(command -v "$1")"; else bad "$1 نصب نیست"; fi
}

echo "=== بررسی نسخه‌ها ==="
check_cmd java
if command -v java >/dev/null 2>&1; then
  java -version 2>&1 | head -1 | sed 's/^/  /'
fi
check_cmd adb
check_cmd emulator
check_cmd sdkmanager
check_cmd kotlinc

echo ""
echo "=== مسیرهای Android SDK ==="
SDK_CANDIDATES=(
  "$ANDROID_HOME"
  "$ANDROID_SDK_ROOT"
  "$HOME/AppData/Local/Android/Sdk"
  "$HOME/Library/Android/sdk"
  "$HOME/Android/Sdk"
  "/opt/android-sdk"
)
FOUND_SDK=""
for p in "${SDK_CANDIDATES[@]}"; do
  [ -n "$p" ] && [ -d "$p" ] && { FOUND_SDK="$p"; break; }
done
if [ -n "$FOUND_SDK" ]; then
  ok "Android SDK: $FOUND_SDK"
  for sub in platforms build-tools platforms-tools emulator cmdline-tools; do
    [ -d "$FOUND_SDK/$sub" ] && ok "  $sub موجود است" || info "  $sub وجود ندارد (شاید لازم نباشد)"
  done
else
  bad "Android SDK پیدا نشد — ANDROID_HOME را تنظیم کنید یا مسیر پیش‌فرض را چک کنید"
fi

echo ""
echo "=== Android Studio ==="
STUDIO_CANDIDATES=(
  "/c/Program Files/Android/Android Studio"
  "$HOME/Applications/android-studio"
  "/opt/android-studio"
  "/Applications/Android Studio.app"
)
FOUND_STUDIO=""
for p in "${STUDIO_CANDIDATES[@]}"; do
  [ -n "$p" ] && [ -d "$p" ] && { FOUND_STUDIO="$p"; break; }
done
[ -n "$FOUND_STUDIO" ] && ok "Android Studio: $FOUND_STUDIO" || bad "Android Studio پیدا نشد"

if [ -n "$FOUND_STUDIO" ]; then
  JBR="$FOUND_STUDIO/jbr"
  [ "$FOUND_STUDIO" = "/Applications/Android Studio.app" ] && JBR="$FOUND_STUDIO/Contents/jbr/Contents/Home"
  if [ -d "$JBR" ]; then ok "JBR داخلی Android Studio: $JBR"; else info "JBR در $JBR پیدا نشد"; fi
fi

echo ""
echo "=== Git ==="
check_cmd git
if command -v git >/dev/null 2>&1; then
  git config user.name >/dev/null 2>&1 && ok "git user.name = $(git config user.name)" || info "git user.name تنظیم نشده"
  git config user.email >/dev/null 2>&1 && ok "git user.email = $(git config user.email)" || info "git user.email تنظیم نشده"
fi

echo ""
echo "نتیجه: $PASS موفق، $FAIL ناموفق"
[ $FAIL -eq 0 ] && echo "محیط آماده به نظر می‌رسد ✅" || echo "موارد FAIL را برطرف کنید"
exit $FAIL
