const thumbnails = import.meta.glob<ImageMetadata>(
  "../content/work/images/*-thumbnail.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

// Map "<id>-thumbnail.<ext>" → id, so lookups don't care about extension.
const byId = new Map(
  Object.entries(thumbnails).map(([path, image]) => {
    const filename = path.slice(path.lastIndexOf("/") + 1);
    return [filename.replace(/-thumbnail\.[^.]+$/, ""), image] as const;
  }),
);

export function getWorkThumbnail(id: string): ImageMetadata | undefined {
  return byId.get(id);
}
