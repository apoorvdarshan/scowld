#!/bin/bash
# Rebuild the device + simulator runtime. Upstream's release zip omits the simulator.
set -euo pipefail
package_dir="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
revision=115deee8ecfbbacb1ab8a6137b62aac1f2f0724d # llama.cpp b12840
curl -fsSL "https://codeload.github.com/ggml-org/llama.cpp/tar.gz/$revision" | tar -xz -C "$work" --strip-components=1
cd "$work"
./build-xcframework.sh ios-device ios-sim
# The binary target needs only the frameworks, not the upstream debugging symbols.
xcodebuild -create-xcframework \
    -framework "$work/build-ios-device/framework/llama.framework" \
    -framework "$work/build-ios-sim/framework/llama.framework" \
    -output "$work/llama.xcframework"
ditto -c -k --keepParent llama.xcframework "$package_dir/llama.xcframework.zip"
