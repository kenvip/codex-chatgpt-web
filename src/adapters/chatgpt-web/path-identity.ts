import { realpathSync } from "node:fs";
import { isAbsolute, join, relative, resolve, toNamespacedPath } from "node:path";

const driveRootCache = new Map<string, { at: number; root: string }>();

/** Rewrite a mapped network drive (N:\\) to its UNC target so both spellings of one share compare equal. */
function withMappedDriveResolved(value: string): string {
  const match = /^([A-Za-z]:)([\\/].*)?$/.exec(value);
  if (!match) return value;
  const drive = match[1]!.toUpperCase();
  const now = Date.now();
  let entry = driveRootCache.get(drive);
  if (!entry || now - entry.at > 30_000) {
    let root = `${drive}\\`;
    try {
      const real = realpathSync.native(`${drive}\\`);
      if (real.startsWith("\\\\") && !real.startsWith("\\\\?\\")) root = real;
    } catch {
      // An unmapped or unavailable drive keeps its literal spelling.
    }
    entry = { at: now, root };
    driveRootCache.set(drive, entry);
  }
  return entry.root.startsWith("\\\\") ? join(entry.root, match[2] ?? "") : value;
}

export function pathIdentity(value: string): string {
  const normalized = resolve(process.platform === "win32" ? withMappedDriveResolved(resolve(value)) : value);
  return process.platform === "win32" ? toNamespacedPath(normalized).toLowerCase() : normalized;
}

export function contains(root: string, path: string): boolean {
  const rel = relative(pathIdentity(root), pathIdentity(path));
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
}

