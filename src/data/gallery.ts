import { buildGalleryAlbums } from "./gallery-model";

const albums = import.meta.glob("../content/albums/*.json", {
  eager: true,
  import: "default",
});

export const galleryAlbums = buildGalleryAlbums(albums);
export type { GalleryPhoto, GalleryAlbum } from "./gallery-model";
