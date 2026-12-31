// swift-tools-version: 5.9
import PackageDescription

let release = "https://github.com/google-ai-edge/LiteRT-LM/releases/download/v0.21.0"

let package = Package(
    name: "LiteRTLM",
    platforms: [.iOS(.v15), .macOS(.v12)],
    products: [.library(name: "LiteRTLM", targets: ["LiteRTLM"])],
    targets: [
        .binaryTarget(
            name: "CLiteRTLM", url: "\(release)/CLiteRTLM.xcframework.zip",
            checksum: "1bc82b9f478bd4dff4435adf8c23ebf499aa1891c44240a79476b916c7fa5ec5"
        ),
        .binaryTarget(
            name: "CLiteRTLM_mac", url: "\(release)/CLiteRTLM_mac.xcframework.zip",
            checksum: "66eaa42dd57674203788a013d002fc6ac16da82a2608b84ebe25f98ac5da224e"
        ),
        .target(name: "LiteRTLM", dependencies: [
            .target(name: "CLiteRTLM", condition: .when(platforms: [.iOS])),
            .target(name: "CLiteRTLM_mac", condition: .when(platforms: [.macOS])),
        ]),
    ]
)
