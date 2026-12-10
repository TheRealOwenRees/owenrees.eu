const coverModules = import.meta.glob<ImageMetadata>(
  "../content/work/images/*-cover.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);
const thumbnailModules = import.meta.glob<ImageMetadata>(
  "../content/work/images/*-thumbnail.{jpg,jpeg,png,webp,avif}",
  { eager: true, import: "default" },
);

// Map "<id>-<suffix>.<ext>" → id, so lookups don't care about extension.
function toMap(modules: Record<string, ImageMetadata>, suffix: string) {
  const pattern = new RegExp(`-${suffix}\\.[^.]+$`);
  return new Map(
    Object.entries(modules).map(([path, image]) => {
      const filename = path.slice(path.lastIndexOf("/") + 1);
      return [filename.replace(pattern, ""), image] as const;
    }),
  );
}

const covers = toMap(coverModules, "cover");
const thumbnails = toMap(thumbnailModules, "thumbnail");

export function getWorkCover(id: string): ImageMetadata | undefined {
  return covers.get(id);
}

export function getWorkThumbnail(id: string): ImageMetadata | undefined {
  return thumbnails.get(id);
}
