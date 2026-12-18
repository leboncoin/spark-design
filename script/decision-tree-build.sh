#!/bin/sh
# Rebuilds the 3 decision trees (.md + .mmd) and renders the .png.
# web.json (upstream) -> platform adapter (ios/android) -> additions -> gen -> render
# usage: script/decision-tree-build.sh [--no-render]
# Exits 1 when a step or a render fails, and 2 for an unknown argument.
set -e
case "$#:${1-}" in
  0:|1:--no-render) ;;
  *) echo "usage: $0 [--no-render]" >&2; exit 2 ;;
esac
cd "$(dirname "$0")/../specs/decision-tree/tools"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
node decision-tree-add.js decision-tree-web.json "$tmp/web.json" web
node decision-tree-ios.js decision-tree-web.json "$tmp/ios0.json"
node decision-tree-add.js "$tmp/ios0.json" "$tmp/ios.json" ios
node decision-tree-android.js decision-tree-web.json "$tmp/android0.json"
node decision-tree-add.js "$tmp/android0.json" "$tmp/android.json" android
node decision-tree-gen.js "$tmp/web.json" ../web decision-tree-web 'Decision tree (Web)' 'Source: Spark Storybook, *Components list > Decision tree*.'
node decision-tree-gen.js "$tmp/ios.json" ../ios decision-tree-ios 'Decision tree (iOS)' 'Adapted from the web decision tree (Spark Storybook). Components not available on iOS are removed and components use their iOS name (without the `Spark` prefix). Menu has no iOS name: on iOS, a `SparkButton` opens the menu.'
node decision-tree-gen.js "$tmp/android.json" ../android decision-tree-android 'Decision tree (Android)' 'Spark Android (Jetpack Compose) component names.'
if [ "${1-}" != "--no-render" ]; then sh decision-tree-render.sh; fi
