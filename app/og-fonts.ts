import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Build-time only: loads the Geist files shipped with the `geist` package so
// the share card and the tab icon use the same typeface as the page.
const dir = join(process.cwd(), "node_modules/geist/dist/fonts");

export const loadFont = (file: string) => readFile(join(dir, file));
