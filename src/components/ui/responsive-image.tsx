import type { ImgHTMLAttributes } from "react";

const widths = [480, 768, 1200, 1600] as const;

function variant(src: string, width: number, extension: "avif" | "webp") {
  return src.replace(/\.jpe?g$/i, `-${width}.${extension}`);
}

function srcSet(src: string, extension: "avif" | "webp") {
  return widths.map((width) => `${variant(src, width, extension)} ${width}w`).join(", ");
}

export function ResponsiveImage({
  src,
  alt,
  sizes = "100vw",
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { src: string; sizes?: string }) {
  const optimized = src.startsWith("/properties/") && /\.jpe?g$/i.test(src);
  if (!optimized) return <img src={src} alt={alt} {...props} />;

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(src, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(src, "webp")} sizes={sizes} />
      <img src={src} alt={alt} sizes={sizes} {...props} />
    </picture>
  );
}
