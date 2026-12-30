const LONGEST = 1600;
const QUALITY = 0.82;

/** Makes a picture smaller in the browser, before it is sent. Returns the original if that did not help. */
export async function shrinkImage(file: File): Promise<File> {
  try {
    const picture = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, LONGEST / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext("2d")?.drawImage(picture, 0, 0, canvas.width, canvas.height);
    picture.close();
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", QUALITY));
    // Browsers that cannot write WebP hand back a PNG, which is still smaller for a large photo.
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, blob.type === "image/webp" ? ".webp" : ".png"), { type: blob.type });
  } catch {
    return file;
  }
}
