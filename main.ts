import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;
const PNG_MAGIC = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_IEND = new Uint8Array([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

interface ImageMeta {
  readonly format: 'png' | 'jpeg';
  readonly width: number;
  readonly height: number;
  readonly bytes: number;
  readonly complete: boolean;
}

function readUint32BE(buf: Uint8Array, offset: number): number {
  return (
    ((buf[offset]! << 24) |
      (buf[offset + 1]! << 16) |
      (buf[offset + 2]! << 8) |
      buf[offset + 3]!) >>>
    0
  );
}

function readUint16BE(buf: Uint8Array, offset: number): number {
  return (buf[offset]! << 8) | buf[offset + 1]!;
}

function inspectImage(buf: Uint8Array): ImageMeta {
  const isPng =
    buf.length >= 24 &&
    PNG_MAGIC.every((byte, idx) => buf[idx] === byte) &&
    buf[12] === 0x49 &&
    buf[13] === 0x48 &&
    buf[14] === 0x44 &&
    buf[15] === 0x52;

  if (isPng) {
    const tail = buf.subarray(Math.max(0, buf.length - PNG_IEND.length));
    const complete =
      tail.length === PNG_IEND.length && PNG_IEND.every((byte, idx) => tail[idx] === byte);
    return {
      format: 'png',
      width: readUint32BE(buf, 16),
      height: readUint32BE(buf, 20),
      bytes: buf.length,
      complete,
    };
  }

  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    const complete = buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9;
    let cursor = 2;
    while (cursor + 9 <= buf.length && buf[cursor] === 0xff) {
      const marker = buf[cursor + 1]!;
      if (marker === 0xff) {
        cursor += 1;
        continue;
      }
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        cursor += 2;
        continue;
      }
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        marker !== 0xc4 &&
        marker !== 0xc8 &&
        marker !== 0xcc
      ) {
        return {
          format: 'jpeg',
          height: readUint16BE(buf, cursor + 5),
          width: readUint16BE(buf, cursor + 7),
          bytes: buf.length,
          complete,
        };
      }
      if (marker === 0xd9 || marker === 0xda) {
        break;
      }
      cursor += 2 + readUint16BE(buf, cursor + 2);
    }
  }

  throw new Error('Unsupported or malformed image header in entry.png');
}

function validateImage(meta: ImageMeta): readonly string[] {
  const issues: string[] = [];
  if (!meta.complete) {
    issues.push(`Image ${meta.format.toUpperCase()} trailer appears truncated`);
  }
  if (meta.bytes > MAX_BYTES) {
    issues.push(`File size ${meta.bytes} exceeds 1 MiB limit (${MAX_BYTES})`);
  }
  if (meta.width < 1 || meta.width > MAX_DIMENSION || meta.height < 1 || meta.height > MAX_DIMENSION) {
    issues.push(`Dimensions ${meta.width}x${meta.height} exceed ${MAX_DIMENSION}x${MAX_DIMENSION}`);
  }
  return issues;
}

function main(): void {
  const rootDir = dirname(fileURLToPath(import.meta.url));
  const sourcePath = resolve(rootDir, 'entry.png');
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  const targetPath = join(outputDir, 'entry.png');

  mkdirSync(outputDir, { recursive: true });
  const raw = readFileSync(sourcePath);
  const meta = inspectImage(raw);
  const issues = validateImage(meta);

  copyFileSync(sourcePath, targetPath);

  if (issues.length > 0) {
    for (const issue of issues) {
      console.error(`Gate validation warning: ${issue}`);
    }
    process.exitCode = 1;
    return;
  }

  const writtenSize = statSync(targetPath).size;
  if (writtenSize !== meta.bytes) {
    throw new Error(`Copy size mismatch: expected ${meta.bytes}, got ${writtenSize}`);
  }
}

main();
