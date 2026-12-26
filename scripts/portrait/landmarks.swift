// Finds the person and the facial features in a photo with Apple Vision (macOS only, runs offline).
// Usage: swiftc -O scripts/portrait/landmarks.swift -o /tmp/landmarks && /tmp/landmarks <photo> <output folder>
import CoreImage
import Foundation
import Vision

let photo = CIImage(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]))!
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let size = photo.extent.size

let person = VNGeneratePersonSegmentationRequest()
person.qualityLevel = .accurate
person.outputPixelFormat = kCVPixelFormatType_OneComponent8
let face = VNDetectFaceLandmarksRequest()
try VNImageRequestHandler(ciImage: photo).perform([person, face])

let raw = CIImage(cvPixelBuffer: person.results!.first!.pixelBuffer)
let mask = raw.transformed(by: CGAffineTransform(scaleX: size.width / raw.extent.width, y: size.height / raw.extent.height))
try CIContext().writePNGRepresentation(of: mask, to: output.appendingPathComponent("mask.png"), format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)

let found = face.results!.first!, box = found.boundingBox, parts = found.landmarks!
func points(_ region: VNFaceLandmarkRegion2D?) -> [[Double]] {
  region?.pointsInImage(imageSize: size).map { [Double($0.x), Double(size.height - $0.y)] } ?? []
}
let json: [String: Any] = [
  "box": [box.minX * size.width, (1 - box.maxY) * size.height, box.width * size.width, box.height * size.height],
  "landmarks": [
    "leftPupil": points(parts.leftPupil), "rightPupil": points(parts.rightPupil),
    "leftBrow": points(parts.leftEyebrow), "rightBrow": points(parts.rightEyebrow),
    "nose": points(parts.nose), "noseCrest": points(parts.noseCrest),
    "median": points(parts.medianLine), "outerLips": points(parts.outerLips),
  ],
]
try JSONSerialization.data(withJSONObject: json).write(to: output.appendingPathComponent("face.json"))
