/**
 * File category types
 */
export type FileCategory =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "archive"
  | "executable"
  | "font"
  | "model"
  | "unknown";

/**
 * Confidence level of detection
 */
export type ConfidenceLevel = "high" | "medium" | "low" | "none";

/**
 * File signature definition
 */
export interface FileSignature {
  /** Magic bytes to match */
  bytes?: number[];
  /** Offset where magic bytes should appear */
  offset?: number;
  /** Extended bytes for additional verification */
  extBytes?: number[];
  /** Offset for extended bytes */
  extOffset?: number;
  /** Text pattern to search for */
  text?: string;
  /** Secondary text pattern */
  secondText?: string;
  /** Content that should be present in file */
  contains?: string;
  /** Human-readable name */
  name: string;
}

/**
 * Detection result
 */
export interface DetectionResult {
  /** Detected MIME type */
  mimeType: string | null;
  /** File type name */
  typeName: string;
  /** File extension (without dot) */
  extension: string | null;
  /** File category */
  category: FileCategory;
  /** Confidence level */
  confidence: ConfidenceLevel;
  /** Whether file matches expected type */
  isValid: boolean;
  /** Whether file extension was spoofed */
  isSpoofed: boolean;
  /** Magic bytes (hex string) */
  magicBytes: string;
}

/**
 * Options for file detection
 */
export interface DetectionOptions {
  /** Number of bytes to read from file (default: 65536) */
  bytesToRead?: number;
  /** Expected file extension for validation */
  expectedExtension?: string;
  /** Expected MIME type for validation */
  expectedMimeType?: string;
}

/**
 * File input types
 */
export type FileInput = Buffer | Uint8Array | ArrayBuffer | Blob | File;
