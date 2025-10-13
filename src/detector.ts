// src/detector.ts

import {
  DetectionResult,
  DetectionOptions,
  FileInput,
  ConfidenceLevel,
  FileCategory,
} from "./types";
import { FILE_SIGNATURES } from "./signatures";
import {
  MIME_TO_CATEGORY,
  EXTENSION_TO_MIME,
  MIME_TO_EXTENSION,
} from "./categories";

/**
 * Convert various file inputs to Uint8Array
 */
async function toUint8Array(input: FileInput): Promise<Uint8Array> {
  if (input instanceof Uint8Array) {
    return input;
  }

  if (input instanceof ArrayBuffer) {
    return new Uint8Array(input);
  }

  // Node.js Buffer check
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(input)) {
    return new Uint8Array(input);
  }

  // Browser Blob/File
  if (input instanceof Blob) {
    const arrayBuffer = await input.arrayBuffer();
    return new Uint8Array(arrayBuffer);
  }

  throw new Error(
    "Unsupported file input type. Expected: Buffer, Uint8Array, ArrayBuffer, Blob, or File"
  );
}

/**
 * Match bytes at specific offset
 */
function matchBytes(
  bytes: Uint8Array,
  signature: number[],
  offset: number = 0
): boolean {
  // Check bounds
  if (offset + signature.length > bytes.length) {
    return false;
  }

  // Compare each byte
  for (let i = 0; i < signature.length; i++) {
    if (bytes[offset + i] !== signature[i]) {
      return false;
    }
  }

  return true;
}

/**
 * Check if text content contains pattern (case-insensitive)
 */
function matchText(text: string, pattern: string): boolean {
  return text.toLowerCase().includes(pattern.toLowerCase());
}

/**
 * Detect MIME type from buffer by checking magic bytes
 */
function detectMimeType(bytes: Uint8Array): {
  mimeType: string | null;
  name: string;
  confidence: ConfidenceLevel;
} {
  // Try to decode as text for text-based formats (SVG, XML, etc.)
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const textContent = decoder.decode(
    bytes.slice(0, Math.min(4096, bytes.length))
  );

  // Iterate through all known file signatures
  for (const [mimeType, signatures] of Object.entries(FILE_SIGNATURES)) {
    for (const sig of signatures) {
      // Check binary magic bytes
      if (sig.bytes) {
        const offset = sig.offset ?? 0;

        if (matchBytes(bytes, sig.bytes, offset)) {
          // Check extended bytes if present (for formats like WebP, WAV)
          if (sig.extBytes && sig.extOffset !== undefined) {
            if (!matchBytes(bytes, sig.extBytes, sig.extOffset)) {
              continue; // Extended bytes don't match, try next signature
            }
          }

          // Check contains pattern for ZIP-based formats (DOCX, XLSX, etc.)
          if (sig.contains) {
            if (matchText(textContent, sig.contains)) {
              return { mimeType, name: sig.name, confidence: "high" };
            }
            continue; // Contains pattern not found, try next signature
          }

          // All checks passed
          return { mimeType, name: sig.name, confidence: "high" };
        }
      }

      // Check text-based signatures (for SVG, XML, etc.)
      if (sig.text) {
        if (matchText(textContent, sig.text)) {
          // Check secondary text pattern if specified
          if (sig.secondText && !matchText(textContent, sig.secondText)) {
            continue;
          }
          return { mimeType, name: sig.name, confidence: "medium" };
        }
      }
    }
  }

  // No signature matched
  return { mimeType: null, name: "Unknown", confidence: "none" };
}

/**
 * Get file category from MIME type
 */
function getCategory(mimeType: string | null): FileCategory {
  if (!mimeType) return "unknown";
  return MIME_TO_CATEGORY[mimeType] || "unknown";
}

/**
 * Convert bytes to hex string for debugging
 */
function toHexString(bytes: Uint8Array, length: number = 16): string {
  const actualLength = Math.min(length, bytes.length);
  return Array.from(bytes.slice(0, actualLength))
    .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
    .join(" ");
}

/**
 * Main detection function
 * Detects file type by reading magic bytes from buffer
 *
 * @param input - File input (Buffer, Uint8Array, ArrayBuffer, Blob, or File)
 * @param options - Detection options
 * @returns Detection result with MIME type, category, and validation info
 *
 * @example
 * ```typescript
 * // Node.js
 * const buffer = fs.readFileSync('image.jpg');
 * const result = await detectFileType(buffer);
 *
 * // Browser
 * const file = event.target.files[0];
 * const result = await detectFileType(file, {
 *   expectedExtension: 'jpg'
 * });
 *
 * console.log(result.mimeType); // 'image/jpeg'
 * console.log(result.isSpoofed); // false
 * ```
 */
export async function detectFileType(
  input: FileInput,
  options: DetectionOptions = {}
): Promise<DetectionResult> {
  const {
    bytesToRead = 65536, // Default: read first 64KB
    expectedExtension,
    expectedMimeType,
  } = options;

  // Convert input to Uint8Array
  let bytes = await toUint8Array(input);

  // Limit bytes to read for performance
  if (bytes.length > bytesToRead) {
    bytes = bytes.slice(0, bytesToRead);
  }

  // Detect MIME type by checking magic bytes
  const detection = detectMimeType(bytes);

  // Get file category
  const category = getCategory(detection.mimeType);

  // Get recommended extension
  const detectedExtension = detection.mimeType
    ? MIME_TO_EXTENSION[detection.mimeType] || null
    : null;

  // Determine expected MIME type for validation
  let finalExpectedMimeType = expectedMimeType;
  if (!finalExpectedMimeType && expectedExtension) {
    finalExpectedMimeType =
      EXTENSION_TO_MIME[expectedExtension.toLowerCase()] ?? undefined;
  }

  // Validation
  const isValid =
    detection.mimeType && finalExpectedMimeType
      ? detection.mimeType === finalExpectedMimeType
      : false;

  const isSpoofed =
    detection.mimeType && finalExpectedMimeType
      ? detection.mimeType !== finalExpectedMimeType
      : false;

  // Generate magic bytes hex string for debugging
  const magicBytes = toHexString(bytes);

  return {
    mimeType: detection.mimeType,
    typeName: detection.name,
    extension: detectedExtension,
    category,
    confidence: detection.confidence,
    isValid,
    isSpoofed,
    magicBytes,
  };
}

/**
 * Check if file matches specific MIME type
 *
 * @param input - File input
 * @param mimeType - Expected MIME type
 * @returns True if file matches the MIME type
 *
 * @example
 * ```typescript
 * const isPNG = await isFileType(buffer, 'image/png');
 * if (isPNG) {
 *   console.log('This is a PNG file');
 * }
 * ```
 */
export async function isFileType(
  input: FileInput,
  mimeType: string
): Promise<boolean> {
  const result = await detectFileType(input);
  return result.mimeType === mimeType;
}

/**
 * Check if file matches specific category
 *
 * @param input - File input
 * @param category - Expected category
 * @returns True if file matches the category
 *
 * @example
 * ```typescript
 * const isImage = await isFileCategory(file, 'image');
 * const isDocument = await isFileCategory(file, 'document');
 * ```
 */
export async function isFileCategory(
  input: FileInput,
  category: FileCategory
): Promise<boolean> {
  const result = await detectFileType(input);
  return result.category === category;
}

/**
 * Validate file against whitelist of allowed MIME types
 *
 * @param input - File input
 * @param allowedMimeTypes - Array of allowed MIME types
 * @returns Detection result with isAllowed flag
 *
 * @example
 * ```typescript
 * const result = await validateWhitelist(file, [
 *   'image/jpeg',
 *   'image/png',
 *   'application/pdf'
 * ]);
 *
 * if (!result.isAllowed) {
 *   throw new Error('File type not allowed');
 * }
 * ```
 */
export async function validateWhitelist(
  input: FileInput,
  allowedMimeTypes: string[]
): Promise<DetectionResult & { isAllowed: boolean }> {
  const result = await detectFileType(input);
  const isAllowed = result.mimeType
    ? allowedMimeTypes.includes(result.mimeType)
    : false;

  return {
    ...result,
    isAllowed,
  };
}

/**
 * Validate file against blacklist of blocked MIME types
 *
 * @param input - File input
 * @param blockedMimeTypes - Array of blocked MIME types
 * @returns Detection result with isBlocked flag
 *
 * @example
 * ```typescript
 * const result = await validateBlacklist(file, [
 *   'application/x-msdownload',  // .exe
 *   'application/x-executable'   // Linux executables
 * ]);
 *
 * if (result.isBlocked) {
 *   throw new Error('Dangerous file type detected');
 * }
 * ```
 */
export async function validateBlacklist(
  input: FileInput,
  blockedMimeTypes: string[]
): Promise<DetectionResult & { isBlocked: boolean }> {
  const result = await detectFileType(input);
  const isBlocked = result.mimeType
    ? blockedMimeTypes.includes(result.mimeType)
    : false;

  return {
    ...result,
    isBlocked,
  };
}
