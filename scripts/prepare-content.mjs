import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";
import { contentEntries } from "./content-validation.mjs";

const root = path.resolve(import.meta.dirname, "..");
const config = yaml.load(
  fs.readFileSync(path.join(root, ".pages.yml"), "utf8"),
);
const entries = contentEntries(config.content).filter(
  (entry) => entry.type === "file",
);
function descriptor(field) {
  return {
    name: field.name,
    type: field.type,
    ...(field.list ? { list: true } : {}),
    ...(field.options?.multiple ? { multiple: true } : {}),
    ...(field.default !== undefined ? { default: field.default } : {}),
    ...(field.fields ? { fields: field.fields.map(descriptor) } : {}),
  };
}
function fieldType(field) {
  const scalar =
    field.type === "object"
      ? `{ ${field.fields.map((child) => `${JSON.stringify(child.name)}${["number", "boolean"].includes(child.type) && !child.required && child.default === undefined ? "?" : ""}: ${fieldType(child)}`).join("; ")} }`
      : field.type === "number"
        ? "number"
        : field.type === "boolean"
          ? "boolean"
          : "string";
  return field.list || field.options?.multiple ? `(${scalar})[]` : scalar;
}
const output = [
  "// Generated from .pages.yml. Run npm run prepare:content after changing the editor schema.",
  'import { normalizeContent } from "./content-model";',
];
for (const [index, entry] of entries.entries()) {
  const name =
    entry.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()) +
    "Content";
  output.push(
    `import raw${index} from ${JSON.stringify(path.relative(path.join(root, "src/data"), path.join(root, entry.path)).replaceAll(path.sep, "/"))};`,
  );
  const shape = fieldType({ type: "object", fields: entry.fields });
  output.push(
    `export const ${name} = normalizeContent(raw${index}, ${JSON.stringify(entry.fields.map(descriptor))}) as unknown as ${shape};`,
  );
}
fs.writeFileSync(
  path.join(root, "src/data/.cms-content.ts"),
  output.join("\n") + "\n",
);
console.log(`Prepared ${entries.length} typed content sources.`);
