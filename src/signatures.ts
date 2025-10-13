import { FileSignature } from "./types";

export const FILE_SIGNATURES: Record<string, FileSignature[]> = {
  // === IMAGES ===
  "image/jpeg": [{ bytes: [0xff, 0xd8, 0xff], offset: 0, name: "JPEG" }],
  "image/png": [
    {
      bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
      offset: 0,
      name: "PNG",
    },
  ],
  "image/gif": [
    { bytes: [0x47, 0x49, 0x46, 0x38, 0x37, 0x61], offset: 0, name: "GIF87a" },
    { bytes: [0x47, 0x49, 0x46, 0x38, 0x39, 0x61], offset: 0, name: "GIF89a" },
  ],
  "image/webp": [
    {
      bytes: [0x52, 0x49, 0x46, 0x46],
      offset: 0,
      extBytes: [0x57, 0x45, 0x42, 0x50],
      extOffset: 8,
      name: "WebP",
    },
  ],
  "image/bmp": [{ bytes: [0x42, 0x4d], offset: 0, name: "BMP" }],
  "image/tiff": [
    { bytes: [0x49, 0x49, 0x2a, 0x00], offset: 0, name: "TIFF (LE)" },
    { bytes: [0x4d, 0x4d, 0x00, 0x2a], offset: 0, name: "TIFF (BE)" },
  ],
  "image/x-icon": [{ bytes: [0x00, 0x00, 0x01, 0x00], offset: 0, name: "ICO" }],
  "image/svg+xml": [
    { text: "<svg", name: "SVG" },
    { text: "<?xml", secondText: "<svg", name: "SVG" },
  ],
  "image/heic": [
    {
      bytes: [0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x63],
      offset: 4,
      name: "HEIC",
    },
  ],
  "image/heif": [
    {
      bytes: [0x66, 0x74, 0x79, 0x70, 0x68, 0x65, 0x69, 0x66],
      offset: 4,
      name: "HEIF",
    },
  ],
  "image/avif": [
    {
      bytes: [0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66],
      offset: 4,
      name: "AVIF",
    },
  ],

  // === DOCUMENTS ===
  "application/pdf": [
    { bytes: [0x25, 0x50, 0x44, 0x46], offset: 0, name: "PDF" },
  ],
  "application/msword": [
    {
      bytes: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1],
      offset: 0,
      name: "DOC",
    },
  ],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    { bytes: [0x50, 0x4b], offset: 0, contains: "word/", name: "DOCX" },
  ],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    { bytes: [0x50, 0x4b], offset: 0, contains: "xl/", name: "XLSX" },
  ],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    { bytes: [0x50, 0x4b], offset: 0, contains: "ppt/", name: "PPTX" },
  ],
  "application/rtf": [
    { bytes: [0x7b, 0x5c, 0x72, 0x74, 0x66], offset: 0, name: "RTF" },
  ],
  "application/vnd.oasis.opendocument.text": [
    {
      bytes: [0x50, 0x4b],
      offset: 0,
      contains: "mimetype",
      secondText: "application/vnd.oasis.opendocument.text",
      name: "ODT",
    },
  ],

  // === ARCHIVES ===
  "application/zip": [
    { bytes: [0x50, 0x4b, 0x03, 0x04], offset: 0, name: "ZIP" },
    { bytes: [0x50, 0x4b, 0x05, 0x06], offset: 0, name: "ZIP (empty)" },
    { bytes: [0x50, 0x4b, 0x07, 0x08], offset: 0, name: "ZIP (spanned)" },
  ],
  "application/x-rar-compressed": [
    {
      bytes: [0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x00],
      offset: 0,
      name: "RAR v1.5+",
    },
    {
      bytes: [0x52, 0x61, 0x72, 0x21, 0x1a, 0x07, 0x01, 0x00],
      offset: 0,
      name: "RAR v5.0+",
    },
  ],
  "application/x-7z-compressed": [
    { bytes: [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c], offset: 0, name: "7Z" },
  ],
  "application/gzip": [{ bytes: [0x1f, 0x8b], offset: 0, name: "GZIP" }],
  "application/x-bzip2": [
    { bytes: [0x42, 0x5a, 0x68], offset: 0, name: "BZIP2" },
  ],
  "application/x-tar": [
    { bytes: [0x75, 0x73, 0x74, 0x61, 0x72], offset: 257, name: "TAR" },
  ],

  // === VIDEOS ===
  "video/mp4": [
    {
      bytes: [0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d],
      offset: 4,
      name: "MP4",
    },
    {
      bytes: [0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32],
      offset: 4,
      name: "MP4",
    },
  ],
  "video/x-msvideo": [
    {
      bytes: [0x52, 0x49, 0x46, 0x46],
      offset: 0,
      extBytes: [0x41, 0x56, 0x49, 0x20],
      extOffset: 8,
      name: "AVI",
    },
  ],
  "video/x-matroska": [
    { bytes: [0x1a, 0x45, 0xdf, 0xa3], offset: 0, name: "MKV" },
  ],
  "video/webm": [
    {
      bytes: [0x1a, 0x45, 0xdf, 0xa3],
      offset: 0,
      contains: "webm",
      name: "WebM",
    },
  ],
  "video/x-flv": [{ bytes: [0x46, 0x4c, 0x56, 0x01], offset: 0, name: "FLV" }],
  "video/quicktime": [
    { bytes: [0x66, 0x74, 0x79, 0x70, 0x71, 0x74], offset: 4, name: "MOV" },
  ],

  // === AUDIO ===
  "audio/mpeg": [
    { bytes: [0xff, 0xfb], offset: 0, name: "MP3" },
    { bytes: [0xff, 0xf3], offset: 0, name: "MP3" },
    { bytes: [0xff, 0xf2], offset: 0, name: "MP3" },
    { bytes: [0x49, 0x44, 0x33], offset: 0, name: "MP3 (ID3)" },
  ],
  "audio/wav": [
    {
      bytes: [0x52, 0x49, 0x46, 0x46],
      offset: 0,
      extBytes: [0x57, 0x41, 0x56, 0x45],
      extOffset: 8,
      name: "WAV",
    },
  ],
  "audio/ogg": [{ bytes: [0x4f, 0x67, 0x67, 0x53], offset: 0, name: "OGG" }],
  "audio/flac": [{ bytes: [0x66, 0x4c, 0x61, 0x43], offset: 0, name: "FLAC" }],
  "audio/aac": [
    { bytes: [0xff, 0xf1], offset: 0, name: "AAC" },
    { bytes: [0xff, 0xf9], offset: 0, name: "AAC" },
  ],
  "audio/x-m4a": [
    {
      bytes: [0x66, 0x74, 0x79, 0x70, 0x4d, 0x34, 0x41],
      offset: 4,
      name: "M4A",
    },
  ],

  // === EXECUTABLES ===
  "application/x-msdownload": [
    { bytes: [0x4d, 0x5a], offset: 0, name: "EXE/DLL" },
  ],
  "application/x-executable": [
    { bytes: [0x7f, 0x45, 0x4c, 0x46], offset: 0, name: "ELF" },
  ],
  "application/x-mach-binary": [
    { bytes: [0xcf, 0xfa, 0xed, 0xfe], offset: 0, name: "Mach-O (32-bit)" },
    { bytes: [0xce, 0xfa, 0xed, 0xfe], offset: 0, name: "Mach-O (64-bit)" },
  ],
  "application/java-archive": [
    { bytes: [0x50, 0x4b], offset: 0, contains: "META-INF/", name: "JAR" },
  ],

  // === FONTS ===
  "font/ttf": [{ bytes: [0x00, 0x01, 0x00, 0x00], offset: 0, name: "TTF" }],
  "font/otf": [{ bytes: [0x4f, 0x54, 0x54, 0x4f], offset: 0, name: "OTF" }],
  "font/woff": [{ bytes: [0x77, 0x4f, 0x46, 0x46], offset: 0, name: "WOFF" }],
  "font/woff2": [{ bytes: [0x77, 0x4f, 0x46, 0x32], offset: 0, name: "WOFF2" }],

  // === 3D MODELS ===
  "model/gltf-binary": [
    { bytes: [0x67, 0x6c, 0x54, 0x46], offset: 0, name: "GLB" },
  ],
  "model/obj": [
    { text: "v ", name: "OBJ" },
    { text: "vn ", name: "OBJ" },
  ],
  "model/stl": [
    { text: "solid", name: "STL (ASCII)" },
    {
      bytes: [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
      offset: 0,
      name: "STL (Binary)",
    },
  ],
};
