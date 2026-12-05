import { isUtf8 } from "node:buffer";
import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

try {
  const bytes = readFileSync(new URL("./tagline.txt", import.meta.url));
  if (!isUtf8(bytes)) {
    throw new Error("tagline.txt must contain valid UTF-8.");
  }
  const text = bytes.toString("utf8");

  if (!text.endsWith("\n")) {
    throw new Error("tagline.txt must end with exactly one LF.");
  }

  const line = text.slice(0, -1);
  if (line.trim().length === 0 || /[\r\n]/u.test(line)) {
    throw new Error("tagline.txt must contain one nonempty line and one final LF.");
  }
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)) {
    throw new Error("tagline.txt must not contain controls, format characters, or line separators.");
  }

  const wordCount = line.trim().split(/\s+/u).length;
  if (wordCount > 14) {
    throw new Error(`tagline.txt has ${wordCount} words; the maximum is 14.`);
  }
  if (Array.from(text).length > 100) {
    throw new Error("tagline.txt exceeds 100 characters including the final LF.");
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDirectory !== undefined) {
    if (outputDirectory.trim().length === 0) {
      throw new Error("MAKEFUN_OUTPUT_DIR must not be empty or blank.");
    }
    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    const outputFile = join(outputDirectory, "entry.txt");
    writeFileSync(outputFile, bytes);
    chmodSync(outputFile, 0o644);
  }

  writeFileSync(1, bytes);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Nightshift entry: ${message}\n`);
  process.exitCode = 1;
}
