import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import os from "node:os";
import sharp from "sharp";
import { prepareMedia } from "./prepare-media.mjs";
import { validateEventDates } from "./event-validation.mjs";
import ts from "typescript";
import * as yaml from "js-yaml";
import React from "react";
import * as icons from "@phosphor-icons/react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  validateContent,
  validateFields,
  contentEntries,
  checkUrl,
} from "./content-validation.mjs";

const root = path.resolve(import.meta.dirname, "..");
const config = yaml.load(
  fs.readFileSync(path.join(root, ".pages.yml"), "utf8"),
);
const require = createRequire(import.meta.url);
function loadTs(file) {
  const compiled = ts.transpileModule(
    fs.readFileSync(path.join(root, file), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    },
  ).outputText;
  const module = { exports: {} };
  new Function("require", "exports", "module", compiled)(
    (name) => (name === "@phosphor-icons/react" ? icons : require(name)),
    module.exports,
    module,
  );
  return module.exports;
}
const { buildGalleryAlbums, thumbnailFor } = loadTs(
  "src/data/gallery-model.ts",
);
const BoardMembers = loadTs("src/components/BoardMembers.tsx").default;
const { normalizeContent } = loadTs("src/data/content-model.ts");
const {
  buildEvents,
  splitEvents,
  eventCalendarFile,
  eventDateLabel,
  eventTimeLabel,
} = loadTs("src/data/event-model.ts");

test("every configured content file and referenced image is valid", () => {
  const fixedFiles = contentEntries(config.content).filter(
    (entry) => entry.type === "file",
  ).length;
  assert.ok(validateContent(root, config).length >= fixedFiles);
});

test("all saved content fields have a friendly CMS editor", () => {
  function check(data, fields, location) {
    for (const [key, value] of Object.entries(data)) {
      const field = fields.find((item) => item.name === key);
      assert.ok(field, `${location}.${key} has no editor`);
      assert.ok(field.label, `${location}.${key} needs a label`);
      if (field.type === "object") {
        if (field.list)
          for (const item of value ?? [])
            check(item, field.fields, `${location}.${key}`);
        else check(value, field.fields, `${location}.${key}`);
      }
    }
  }
  for (const entry of contentEntries(config.content)) {
    const files =
      entry.type === "file"
        ? [entry.path]
        : !fs.existsSync(path.join(root, entry.path))
          ? []
          : fs
              .readdirSync(path.join(root, entry.path))
              .filter((file) => file.endsWith(".json"))
              .map((file) => `${entry.path}/${file}`);
    for (const file of files)
      check(
        JSON.parse(fs.readFileSync(path.join(root, file))),
        entry.fields,
        file,
      );
    if (entry.type === "file") assert.equal(entry.operations.delete, false);
  }
});

test("bad content cannot publish: missing wording, bad images and unsafe links", () => {
  assert.throws(
    () =>
      validateFields(
        {},
        [{ name: "title", type: "string", required: true }],
        "Page",
        root,
      ),
    /required/,
  );
  assert.throws(
    () =>
      validateFields(
        { photo: "/assets/uploads/missing.jpg" },
        [{ name: "photo", type: "image" }],
        "Page",
        root,
      ),
    /does not exist/,
  );
  assert.throws(
    () =>
      validateFields(
        { url: "javascript:alert(1)" },
        [{ name: "url", type: "string" }],
        "Page",
        root,
      ),
    /https/,
  );
  assert.throws(
    () => checkUrl("//evil.example/image.jpg", "Photo", { image: true, root }),
    /https/,
  );
  assert.throws(
    () =>
      validateFields(
        { paragraphs: [] },
        [{ name: "paragraphs", type: "text", list: { min: 1 } }],
        "Page",
        root,
      ),
    /at least/,
  );
  assert.doesNotThrow(() =>
    validateFields(
      { url: "/events" },
      [{ name: "url", type: "string" }],
      "Page",
      root,
    ),
  );
});

test("albums support additions, sorting, hidden and empty albums, captions and optional covers", () => {
  const albums = buildGalleryAlbums({
    "albums/later.json": {
      title: "Later",
      order: 2,
      images: ["/assets/uploads/a.jpg"],
    },
    "albums/first.json": {
      title: "First",
      order: 1,
      images: ["/assets/uploads/b.jpg"],
      captions: [
        { image: "/assets/uploads/b.jpg", caption: "Community gathering" },
      ],
    },
    "albums/hidden.json": {
      title: "Hidden",
      published: false,
      images: ["/assets/uploads/c.jpg"],
    },
    "albums/empty.json": { title: "Empty" },
  });
  assert.deepEqual(
    albums.map((item) => item.title),
    ["First", "Later"],
  );
  assert.equal(albums[0].cover, "/assets/thumbnails/uploads/b.jpg.webp");
  assert.equal(albums[0].photos[0].alt, "Community gathering");
  assert.equal(albums[0].photos[0].caption, "Community gathering");
  assert.equal(albums[0].date, "");
  assert.equal(
    thumbnailFor("/assets/gallery/luna-jamz/full/luna-jamz-01.jpg"),
    "/assets/thumbnails/gallery/luna-jamz/full/luna-jamz-01.jpg.webp",
  );
  assert.deepEqual(buildGalleryAlbums({}), []);
});

test("board is hidden when empty and respects visibility, order and optional portraits", () => {
  const render = (members) =>
    renderToStaticMarkup(
      React.createElement(BoardMembers, {
        heading: "Meet the Team",
        description: "",
        members,
      }),
    );
  assert.equal(render([]), "");
  assert.equal(
    render([{ name: "Hidden test member", role: "Test", published: false }]),
    "",
  );
  const html = render([
    { name: "Second test member", role: "Member", order: 2 },
    {
      name: "First test member",
      role: "Chair",
      order: 1,
      bio: "Test biography",
    },
  ]);
  assert.ok(
    html.indexOf("First test member") < html.indexOf("Second test member"),
  );
  assert.ok(html.includes("Test biography"));
  assert.ok(!html.includes("<img"));
});

test("free-plan setup uses repository uploads and automatic main-branch publishing", () => {
  assert.equal(config.media.input, "public/assets");
  assert.ok(!config.media.storage);
  const workflow = yaml.load(
    fs.readFileSync(path.join(root, ".github/workflows/publish.yml"), "utf8"),
  );
  assert.deepEqual(workflow.on.push.branches, ["main"]);
  assert.ok(workflow.jobs.build.steps.some((step) => step.run === "npm test"));
  assert.ok(
    workflow.jobs.build.steps.some((step) => step.run === "npm run build"),
  );
  assert.equal(workflow.jobs.deploy.needs, "build");
});

test("uploaded photos are resized and get real gallery thumbnails", async () => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "aim-media-test-"));
  try {
    const source = path.join(temporary, "public/assets/uploads");
    fs.mkdirSync(source, { recursive: true });
    await sharp({
      create: { width: 2400, height: 1600, channels: 3, background: "#23649d" },
    })
      .jpeg()
      .toFile(path.join(source, "sample.jpg"));
    await prepareMedia(temporary);
    const photo = await sharp(
      path.join(temporary, "dist/assets/uploads/sample.jpg"),
    ).metadata();
    const thumbnail = await sharp(
      path.join(temporary, "dist/assets/thumbnails/uploads/sample.jpg.webp"),
    ).metadata();
    assert.equal(photo.width, 1800);
    assert.equal(thumbnail.width, 640);
    assert.equal(thumbnail.format, "webp");
    assert.ok(fs.existsSync(path.join(temporary, "dist/.nojekyll")));
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});

test("cleared optional fields and empty lists have stable content types and defaults", () => {
  const fields = [
    { name: "description", type: "text" },
    {
      name: "members",
      type: "object",
      list: true,
      fields: [{ name: "name", type: "string" }],
    },
    { name: "published", type: "boolean", default: true },
  ];
  assert.deepEqual(normalizeContent({}, fields), {
    description: "",
    members: [],
    published: true,
  });
  const overrides = new Map();
  for (const entry of contentEntries(config.content).filter(
    (item) => item.type === "file",
  )) {
    const file = path.join(root, entry.path);
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    function clearOptional(object, schema) {
      for (const field of schema) {
        if (!field.required) delete object[field.name];
        else if (field.list || field.options?.multiple) object[field.name] = [];
        else if (field.type === "object")
          clearOptional(object[field.name], field.fields);
      }
    }
    clearOptional(data, entry.fields);
    overrides.set(file, JSON.stringify(data));
  }
  const parsed = ts.getParsedCommandLineOfConfigFile(
    path.join(root, "tsconfig.app.json"),
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: (error) => {
        throw new Error(
          ts.flattenDiagnosticMessageText(error.messageText, " "),
        );
      },
    },
  );
  const host = ts.createCompilerHost(parsed.options);
  const original = host.readFile;
  host.readFile = (file) => overrides.get(file) ?? original(file);
  const program = ts.createProgram(parsed.fileNames, parsed.options, host);
  const errors = ts.getPreEmitDiagnostics(program);
  assert.deepEqual(
    errors.map((error) =>
      ts.flattenDiagnosticMessageText(error.messageText, " "),
    ),
    [],
  );
});

test("deleting every album still allows publishing with other collection entries", () => {
  const expectedFiles = validateContent(root, config)
    .map((file) => path.relative(root, file))
    .filter(
      (file) =>
        !file.startsWith(`src${path.sep}content${path.sep}albums${path.sep}`),
    );
  const temporary = fs.mkdtempSync(
    path.join(os.tmpdir(), "aim-empty-gallery-"),
  );
  try {
    fs.mkdirSync(path.join(temporary, "src"), { recursive: true });
    fs.cpSync(
      path.join(root, "src/content"),
      path.join(temporary, "src/content"),
      { recursive: true },
    );
    fs.rmSync(path.join(temporary, "src/content/albums"), {
      recursive: true,
      force: true,
    });
    fs.symlinkSync(
      path.join(root, "public"),
      path.join(temporary, "public"),
      "dir",
    );
    const fixture = path.join(
      "src",
      "content",
      "event-list",
      "_publishing-regression.json",
    );
    fs.mkdirSync(path.dirname(path.join(temporary, fixture)), {
      recursive: true,
    });
    fs.writeFileSync(
      path.join(temporary, fixture),
      JSON.stringify({
        title: "Publishing regression fixture",
        start: "2099-12-01T18:00",
        location: "Test venue",
        published: false,
      }),
    );
    assert.deepEqual(
      validateContent(temporary, config)
        .map((file) => path.relative(temporary, file))
        .sort(),
      [...new Set([...expectedFiles, fixture])].sort(),
    );
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});

test("CMS events sort by date, hide unpublished records and retain past events", () => {
  const events = buildEvents({
    "events/later.json": {
      title: "Later",
      start: "2027-01-10T15:00",
      location: "Hot Springs",
    },
    "events/earlier.json": {
      title: "Earlier",
      start: "2026-12-06T15:00",
      end: "2026-12-06T17:30",
      location: "Hot Springs",
    },
    "events/hidden.json": {
      title: "Hidden",
      start: "2026-12-01T15:00",
      location: "Hot Springs",
      published: false,
    },
  });
  assert.deepEqual(
    events.map((event) => event.title),
    ["Earlier", "Later"],
  );
  assert.equal(events[0].flyer, undefined);
  const groups = splitEvents(events, Date.parse("2026-12-07T00:00:00Z"));
  assert.deepEqual(
    groups.upcoming.map((event) => event.title),
    ["Later"],
  );
  assert.deepEqual(
    groups.past.map((event) => event.title),
    ["Earlier"],
  );
  assert.equal(eventTimeLabel(events[0]), "3:00 PM - 5:30 PM Central");
  assert.equal(eventDateLabel(events[0]), "Sunday, December 6, 2026");
  assert.deepEqual(buildEvents({}), []);
});

test("event dates reject impossible dates, backwards ends and unsafe ticket links", () => {
  assert.throws(
    () => validateEventDates({ start: "2027-02-30T15:00" }, "Event"),
    /invalid/,
  );
  assert.throws(
    () => validateEventDates({ start: "2027-03-14T02:30" }, "Event"),
    /invalid Central/,
  );
  assert.throws(
    () =>
      validateEventDates(
        { start: "2027-01-10T15:00", end: "2027-01-10T14:00" },
        "Event",
      ),
    /end after/,
  );
  assert.throws(
    () => validateEventDates({ start: "2027-01-10" }, "Event"),
    /choose a start/,
  );
  assert.doesNotThrow(() =>
    validateEventDates(
      { start: "2027-01-10", end: "2027-01-10", allDay: true },
      "Event",
    ),
  );
  const schema = contentEntries(config.content).find(
    (entry) => entry.name === "event-list",
  );
  assert.ok(schema);
  assert.equal(
    schema.fields.find((field) => field.name === "flyer").type,
    "image",
  );
  assert.ok(!schema.fields.find((field) => field.name === "flyer").required);
  assert.throws(
    () =>
      validateFields(
        {
          title: "Test",
          start: "2027-01-10T15:00",
          location: "Test venue",
          registrationUrl: "javascript:alert(1)",
        },
        schema.fields,
        "Event",
        root,
      ),
    /invalid format/,
  );
});

test("calendar downloads preserve Central time, daylight saving time and all-day end dates", () => {
  const make = (data) =>
    buildEvents({
      "events/example.json": {
        title: "AIM event",
        location: "Hot Springs",
        ...data,
      },
    })[0];
  assert.ok(
    eventCalendarFile(
      make({ start: "2027-01-10T15:00", end: "2027-01-10T17:30" }),
    ).includes("DTSTART:20270110T210000Z"),
  );
  assert.ok(
    eventCalendarFile(
      make({ start: "2027-07-11T15:00", end: "2027-07-11T17:30" }),
    ).includes("DTSTART:20270711T200000Z"),
  );
  const allDay = eventCalendarFile(
    make({ start: "2027-01-10", end: "2027-01-11", allDay: true }),
  );
  assert.ok(allDay.includes("DTSTART;VALUE=DATE:20270110"));
  assert.ok(allDay.includes("DTEND;VALUE=DATE:20270112"));
  assert.equal(
    eventTimeLabel(make({ start: "2027-01-10", allDay: true })),
    "All day",
  );
  assert.ok(
    eventCalendarFile(make({ start: "2027-01-10T15:00" })).includes(
      "DTSTART:20270110T210000Z",
    ),
  );
  assert.ok(
    eventCalendarFile(
      make({ start: "2027-01-10T15:00", cancelled: true }),
    ).includes("STATUS:CANCELLED"),
  );
});

test("an empty event collection is publishable and Airtable is disconnected", () => {
  const settings = JSON.parse(
    fs.readFileSync(path.join(root, "src/content/settings.json"), "utf8"),
  );
  assert.ok(!("airtableEventsUrl" in settings));
  const page = fs.readFileSync(
    path.join(root, "src/pages/EventsPage.tsx"),
    "utf8",
  );
  assert.ok(!page.includes("<iframe"));
  assert.ok(page.includes("<EventListings"));
  assert.doesNotThrow(() => validateContent(root, config));
  const api = fs.readFileSync(path.join(root, "src/data/events.ts"), "utf8");
  assert.ok(api.includes("import.meta.glob"));
});
