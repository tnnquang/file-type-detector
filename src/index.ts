// src/index.ts
// Main entry point for the file-type-detector library

/**
 * @packageDocumentation
 * File Type Detector - Detect real file type by checking magic bytes
 *
 * @example
 * ```typescript
 * import { detectFileType } from '@yourname/file-type-detector';
 *
 * const result = await detectFileType(buffer);
 * console.log(result.mimeType); // 'image/jpeg'
 * ```
 */

// Export main detection functions
export {
  detectFileType,
  isFileType,
  isFileCategory,
  validateWhitelist,
  validateBlacklist,
} from "./detector";

// Export TypeScript types and interfaces
export type {
  FileCategory,
  ConfidenceLevel,
  FileSignature,
  DetectionResult,
  DetectionOptions,
  FileInput,
} from "./types";

// Export signature database (for advanced usage)
export { FILE_SIGNATURES } from "./signatures";

// Export mapping tables (for advanced usage)
export {
  MIME_TO_CATEGORY,
  EXTENSION_TO_MIME,
  MIME_TO_EXTENSION,
} from "./categories";

// Default export - most common use case
import { detectFileType } from "./detector";
export default detectFileType;

/**
 * Library version
 */
export const VERSION = "1.0.0";

/**
 * Supported file categories
 */
export const SUPPORTED_CATEGORIES = [
  "image",
  "video",
  "audio",
  "document",
  "archive",
  "executable",
  "font",
  "model",
] as const;
