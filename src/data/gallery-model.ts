export type GalleryPhoto = {
  id: string;
  alt: string;
  thumb: string;
  full: string;
  caption?: string;
};
export type GalleryAlbum = {
  slug: string;
  title: string;
  date: string;
  description: string;
  cover: string;
  photos: GalleryPhoto[];
};
export type AlbumContent = {
  title: string;
  date?: string;
  description?: string;
  cover?: string;
  images?: string[];
  captions?: { image: string; caption: string }[];
  order?: number;
  published?: boolean;
};

export function thumbnailFor(image: string): string {
  if (image.startsWith("/assets/gallery/"))
    return image.replace("/full/", "/thumb/");
  if (image.startsWith("/assets/uploads/"))
    return image.replace("/assets/uploads/", "/assets/thumbnails/") + ".webp";
  return image;
}

export function buildGalleryAlbums(
  files: Record<string, unknown>,
): GalleryAlbum[] {
  return Object.entries(files)
    .map(([path, data]) => ({ path, album: data as AlbumContent }))
    .filter(
      ({ album }) =>
        album.published !== false && (album.images?.length ?? 0) > 0,
    )
    .sort(
      (a, b) =>
        (a.album.order ?? 0) - (b.album.order ?? 0) ||
        a.path.localeCompare(b.path),
    )
    .map(({ path, album }) => {
      const slug = path
        .split("/")
        .pop()!
        .replace(/\.json$/, "");
      const photos = (album.images ?? []).map((image, index) => ({
        id: `${slug}-${index}`,
        alt:
          album.captions?.find((item) => item.image === image)?.caption ||
          `${album.title} community photo ${index + 1}`,
        caption: album.captions?.find((item) => item.image === image)?.caption,
        thumb: thumbnailFor(image),
        full: image,
      }));
      return {
        slug,
        title: album.title,
        date: album.date ?? "",
        description: album.description ?? "",
        cover: album.cover || photos[0].thumb,
        photos,
      };
    });
}
