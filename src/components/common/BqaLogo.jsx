import React, { useState, useEffect } from "react";

export default function BqaLogo({
  logoUrl = "/logo-bqa.png",
  alt = "Logo Pondok BQA Pucung",
  className = "h-12 w-auto object-contain",
}) {
  const [imgSrc, setImgSrc] = useState(logoUrl || "/logo-bqa.png");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(logoUrl || "/logo-bqa.png");
    setHasError(false);
  }, [logoUrl]);

  if (hasError) {
    return (
      <div className="inline-flex items-center justify-center rounded-lg border border-amber-400/50 bg-[#041E17] px-3 py-1.5 text-xs font-bold tracking-wide text-amber-400">
        BQA PUCUNG
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imgSrc !== "/logo-bqa.png") {
          setImgSrc("/logo-bqa.png");
        } else {
          setHasError(true);
        }
      }}
    />
  );
}