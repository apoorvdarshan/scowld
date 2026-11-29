// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "LocalVoice",
    platforms: [.iOS(.v17)],
    products: [.library(name: "LocalVoice", targets: ["LocalVoice"])],
    targets: [
        .binaryTarget(name: "llama", path: "llama.xcframework.zip"),
        .target(name: "LocalVoice", dependencies: ["llama"], linkerSettings: [.linkedFramework("Accelerate"), .linkedFramework("Metal")])
    ],
    cxxLanguageStandard: .cxx17
)
