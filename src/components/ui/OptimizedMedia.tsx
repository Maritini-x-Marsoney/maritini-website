interface PictureAssetProps {
  avifSrc?: string;
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function OptimizedPicture({
  avifSrc,
  webpSrc,
  fallbackSrc,
  alt,
  className = "",
  eager = false,
}: PictureAssetProps) {
  return (
    <picture>
      {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={fallbackSrc}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

interface AmbientVideoProps {
  mp4Src: string;
  posterSrc?: string;
  className?: string;
}

export function AmbientVideo({ mp4Src, posterSrc, className = "" }: AmbientVideoProps) {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      poster={posterSrc}
      preload="metadata"
      className={className}
    >
      <source src={mp4Src} type="video/mp4" />
    </video>
  );
}