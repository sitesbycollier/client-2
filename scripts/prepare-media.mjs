import { readdir, mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
async function optimize(directory, root, relative = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = path.join(relative, entry.name);
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await optimize(source, root, name);
      continue;
    }
    if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;
    const destination = path.join(root, "dist/assets/uploads", name);
    const thumb = path.join(root, "dist/assets/thumbnails", name + ".webp");
    await mkdir(path.dirname(destination), { recursive: true });
    await mkdir(path.dirname(thumb), { recursive: true });
    const bytes = await readFile(source);
    await sharp(bytes)
      .rotate()
      .resize({
        width: 1800,
        height: 1800,
        fit: "inside",
        withoutEnlargement: true,
      })
      .toFile(destination);
    await sharp(bytes)
      .rotate()
      .resize({
        width: 640,
        height: 640,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 78 })
      .toFile(thumb);
    console.log(`Prepared website photo: ${name}`);
  }
}
export async function prepareMedia(root) {
  const input = path.join(root, "public/assets/uploads");
  await mkdir(input, { recursive: true });
  await mkdir(path.join(root, "dist"), { recursive: true });
  await optimize(input, root);
  await writeFile(path.join(root, "dist/.nojekyll"), "");
}

if (process.argv[1] === fileURLToPath(import.meta.url))
  await prepareMedia(root);
