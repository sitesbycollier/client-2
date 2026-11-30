import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";
import { validateContent } from "./content-validation.mjs";

const root = path.resolve(import.meta.dirname, "..");
const config = yaml.load(
  fs.readFileSync(path.join(root, ".pages.yml"), "utf8"),
);
try {
  const files = validateContent(root, config);
  console.log(`Checked ${files.length} content files and their image links.`);
} catch (error) {
  console.error(`Website content needs attention: ${error.message}`);
  process.exitCode = 1;
}
