#!/bin/sh
# Rebuilds the 3 decision trees (.md + .mmd) and renders the .png.
# web.json (upstream) -> platform adapter (ios/android) -> additions -> gen -> render
# usage: script/decision-tree-build.sh [--no-render]
set -e
cd "$(dirname "$0")/../specs/decision-tree/tools"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
node decision-tree-add.js decision-tree-web.json "$tmp/web.json" web
node decision-tree-ios.js decision-tree-web.json "$tmp/ios0.json"
node decision-tree-add.js "$tmp/ios0.json" "$tmp/ios.json" ios
node decision-tree-android.js decision-tree-web.json "$tmp/android0.json"
node decision-tree-add.js "$tmp/android0.json" "$tmp/android.json" android
node decision-tree-gen.js "$tmp/web.json" ../web decision-tree-web 'Decision tree (Web)' 'Source: Spark Storybook, *Components list > Decision tree*.'
node decision-tree-gen.js "$tmp/ios.json" ../ios decision-tree-ios 'Decision tree (iOS)' 'Adapted from the web decision tree (Spark Storybook). Components not available on iOS are removed and components use their iOS name (without the `Spark` prefix).'
node decision-tree-gen.js "$tmp/android.json" ../android decision-tree-android 'Decision tree (Android)' 'Spark Android (Jetpack Compose) component names.'
[ "$1" = "--no-render" ] || sh decision-tree-render.sh
