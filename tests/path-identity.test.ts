import { describe, expect, test } from "bun:test";
import { contains, pathIdentity } from "../src/adapters/chatgpt-web/path-identity";

describe("pathIdentity", () => {
  test("is case-insensitive on Windows and stable for repeated calls", () => {
    const a = pathIdentity(process.platform === "win32" ? "C:\\Users\\X\\Proj" : "/tmp/proj");
    expect(pathIdentity(process.platform === "win32" ? "c:\\users\\x\\proj\\" : "/tmp/proj/")).toBe(a);
  });
  test("contains matches nested paths only", () => {
    const root = process.platform === "win32" ? "C:\\a\\b" : "/a/b";
    const inner = process.platform === "win32" ? "C:\\a\\b\\c" : "/a/b/c";
    const other = process.platform === "win32" ? "C:\\a\\bc" : "/a/bc";
    expect(contains(root, inner)).toBe(true);
    expect(contains(root, other)).toBe(false);
  });
});
