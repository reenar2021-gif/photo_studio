import React, { useState } from "react";

export default function ImageFrame({ src, fallbackSrc, alt, className = "", imageClassName = "", loading = "lazy" }) {
  const [image, setImage] = useState({ requestedSource: src, source: src, status: "loading", fallback: false });
  const currentImage = image.requestedSource === src
    ? image
    : { requestedSource: src, source: src, status: "loading", fallback: false };
  const unavailableLabel = alt ? `${alt} unavailable` : "Photograph unavailable";

  return <span className={`media-frame media-${currentImage.status} ${className}`} aria-busy={currentImage.status === "loading"}>
    {currentImage.status === "loading" && <span className="media-message" role="status">Loading photograph</span>}
    {currentImage.status === "error"
      ? <span className="media-message media-error-message" role="img" aria-label={unavailableLabel}>Photograph unavailable</span>
      : <img
        key={currentImage.source}
        className={imageClassName}
        src={currentImage.source}
        alt={alt}
        loading={loading}
        onLoad={() => setImage({ ...currentImage, status: "loaded" })}
        onError={() => {
          if (!currentImage.fallback && fallbackSrc && fallbackSrc !== currentImage.source) {
            setImage({ requestedSource: src, source: fallbackSrc, status: "loading", fallback: true });
          } else {
            setImage({ ...currentImage, status: "error" });
          }
        }}
      />}
  </span>;
}
