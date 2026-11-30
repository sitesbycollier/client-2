import fs from "node:fs";
import path from "node:path";
import { validateEventDates } from "./event-validation.mjs";

function fail(location, message) {
  throw new Error(`${location}: ${message}`);
}

export function checkUrl(value, location, { image = false, root } = {}) {
  if (!value) return;
  if (image && value.startsWith("/assets/")) {
    const local = path.resolve(root, "public", value.slice(1));
    if (!local.startsWith(path.resolve(root, "public/assets") + path.sep))
      fail(location, "invalid image path");
    if (!fs.existsSync(local)) fail(location, `image does not exist: ${value}`);
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(local))
      fail(location, "unsupported image type");
    return;
  }
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password)
      throw new Error();
  } catch {
    fail(location, "enter a complete https:// link");
  }
}

export function validateFields(value, fields, location, root) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    fail(location, "expected content fields");
  for (const field of fields) {
    const item = value[field.name];
    const key = `${location}.${field.name}`;
    if (item === undefined || item === null || item === "") {
      if (field.required) fail(key, "required field is missing");
      continue;
    }
    if (field.list || (field.type === "image" && field.options?.multiple)) {
      if (!Array.isArray(item)) fail(key, "expected a list");
      if (field.list?.min && item.length < field.list.min)
        fail(key, `keep at least ${field.list.min} item(s)`);
      if (field.list?.max && item.length > field.list.max)
        fail(key, `use at most ${field.list.max} item(s)`);
      for (const [index, entry] of item.entries())
        validateFields(
          { entry },
          [
            {
              ...field,
              name: "entry",
              required: true,
              list: false,
              options: { ...field.options, multiple: false },
            },
          ],
          `${key}[${index}]`,
          root,
        );
    } else if (field.type === "object") {
      validateFields(item, field.fields, key, root);
    } else if (field.type === "number") {
      if (typeof item !== "number" || !Number.isFinite(item))
        fail(key, "expected a number");
    } else if (field.type === "boolean") {
      if (typeof item !== "boolean") fail(key, "expected true or false");
    } else {
      if (typeof item !== "string") fail(key, "expected text");
      if (field.required && !item.trim()) fail(key, "required text is blank");
      if (field.pattern) {
        const pattern =
          typeof field.pattern === "string"
            ? field.pattern
            : field.pattern.regex;
        if (pattern && !new RegExp(pattern).test(item))
          fail(key, "text has an invalid format");
      }
      if (field.type === "image") checkUrl(item, key, { image: true, root });
      if (["to", "url", "href"].includes(field.name)) {
        if (
          !/^(\/(?:about|events|gallery|updates|gathering-place|campaign|get-involved)?(?:#[a-zA-Z0-9_-]+)?|#[a-zA-Z0-9_-]+)$/.test(
            item,
          )
        )
          checkUrl(item, key, { root });
      }
    }
  }
}

export function contentEntries(items) {
  return items.flatMap((item) =>
    item.type === "group" ? contentEntries(item.items) : [item],
  );
}

export function validateContent(root, config) {
  const results = [];
  for (const entry of contentEntries(config.content)) {
    const directory = path.join(root, entry.path);
    const files =
      entry.type === "file"
        ? [directory]
        : !fs.existsSync(directory)
          ? []
          : fs
              .readdirSync(directory)
              .filter((file) => file.endsWith(".json"))
              .map((file) => path.join(directory, file));
    for (const file of files) {
      const data = JSON.parse(fs.readFileSync(file, "utf8"));
      validateFields(data, entry.fields, path.relative(root, file), root);
      if (entry.name === "event-list") {
        validateEventDates(data, path.relative(root, file));
        checkUrl(
          data.registrationUrl,
          `${path.relative(root, file)}.registrationUrl`,
          { root },
        );
      }
      results.push(file);
    }
  }
  const settings = JSON.parse(
    fs.readFileSync(path.join(root, "src/content/settings.json"), "utf8"),
  );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email))
    fail("Contact email", "enter a valid email address");
  const phone = settings.phone.replace(/\D/g, "");
  if (!/^(1\d{10}|\d{10})$/.test(phone))
    fail("Contact phone", "enter a US phone number including area code");
  for (const key of [
    "donateUrl",
    "brevoFormUrl",
    "facebookUrl",
    "instagramUrl",
    "galleryUploadUrl",
    "galleryEmbedUrl",
  ])
    checkUrl(settings[key], key, { root });
  if (!new URL(settings.brevoFormUrl).hostname.endsWith(".sibforms.com"))
    fail("Email signup link", "use the Brevo form URL");
  return results;
}
