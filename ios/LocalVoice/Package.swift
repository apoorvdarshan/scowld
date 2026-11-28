// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "LocalVoice",
    platforms: [.iOS(.v17)],
    products: [.library(name: "LocalVoice", targets: ["LocalVoice"])],
    targets: [
        .binaryTarget(name: "llama", url: "https://github.com/ggml-org/llama.cpp/releases/download/b12840/llama-b12840-xcframework.zip", checksum: "aea18625ade342d985c2746ac9f48d8964417f13552962242ffeca1ec1d14d5a"),
        .target(name: "LocalVoice", dependencies: ["llama"], linkerSettings: [.linkedFramework("Accelerate"), .linkedFramework("Metal")])
    ],
    cxxLanguageStandard: .cxx17
)
