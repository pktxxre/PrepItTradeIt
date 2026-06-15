import { useState } from "react";

// Renders a photo, but if it fails to load (offline, bad CDN, wrong id) it
// swaps to an emoji on a warm gradient. Guarantees the demo never shows a
// broken-image icon.
export function SmartImage({
  src,
  emoji,
  className,
  fallbackClassName,
}: {
  src: string;
  emoji: string;
  className?: string;
  fallbackClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={fallbackClassName ?? className}>{emoji}</div>;
  }
  return (
    <img
      src={src}
      className={className}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
