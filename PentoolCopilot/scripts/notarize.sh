#!/usr/bin/env bash
# Build, sign with Developer ID, notarise and staple Pentool Copilot.
# One-time: xcrun notarytool store-credentials pentool --apple-id YOU --team-id TEAMID
set -euo pipefail
cd "$(dirname "$0")/.."
xcodegen generate
xcodebuild -project PentoolCopilot.xcodeproj -scheme PentoolCopilot -configuration Release \
  -archivePath build/PentoolCopilot.xcarchive archive
cat > build/export.plist <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>method</key><string>developer-id</string></dict></plist>
PLIST
xcodebuild -exportArchive -archivePath build/PentoolCopilot.xcarchive -exportPath build/export -exportOptionsPlist build/export.plist
ditto -c -k --keepParent "build/export/Pentool Copilot.app" build/PentoolCopilot.zip 2>/dev/null \
  || ditto -c -k --keepParent build/export/PentoolCopilot.app build/PentoolCopilot.zip
xcrun notarytool submit build/PentoolCopilot.zip --keychain-profile pentool --wait
xcrun stapler staple build/export/*.app
echo "Done: $(ls -d build/export/*.app)"
