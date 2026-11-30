# AIM Gallery Workflow

The site has a curated photo gallery at `/gallery`.

The photo gallery and event listings are separate Pages CMS collections.
Event flyers are attached to events; gallery albums contain community photos.

## Current Photo Batches

The current static albums are stored in:

- `public/assets/gallery/luna-jamz`
- `public/assets/gallery/larry-house`

Each album has:

- `full`: web-sized images for the click-through viewer
- `thumb`: smaller images for the gallery grid

Album content is in `src/content/albums/*.json` and edited through **Gallery
albums** in Pages CMS. `src/data/gallery.ts` loads that content automatically.

## Current Hands-Off Workflow

Use the free Pages CMS editor to create albums, select or upload multiple photos,
and save. Staff can also reorder or hide albums and add optional captions.
New uploads default to `public/assets/uploads`. The media library also includes
existing website images so staff can preview and reuse them. Production builds resize photos and generate
640px thumbnails automatically. Saving content on `main` triggers checked
publishing through `.github/workflows/publish.yml`.

See [the staff guide](content-editor-guide.md) for the complete process.

This is a staff editor, not an anonymous public submission service. The **Events**
collection manages events and flyers separately. No Cloudinary account or paid
media service is required.

## Website Hooks

Shared site settings in Pages CMS include optional external submission/gallery
links. Existing environment overrides remain supported:

- `VITE_GALLERY_UPLOAD_URL`: public photo upload link
- `VITE_GALLERY_EMBED_URL`: optional public gallery embed URL

After those are set and the site is rebuilt:

- The `/gallery` page will show a `Submit Photos` button.
- If an embed URL is provided, the embedded public gallery appears below the
  curated albums.

## Moderation

Do not publish public uploads automatically unless the upload service has a
good moderation workflow. The safest process is:

1. People submit photos through the shared upload link.
2. A trusted AIM person reviews the submissions.
3. Approved photos are moved into the public gallery collection.

That keeps the site hands-off for Garrett while still preventing spam, bad
images, or accidental private photos from appearing publicly.
