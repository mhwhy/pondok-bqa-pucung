import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Cropper from "react-easy-crop";
import { X, ZoomIn, Check } from "lucide-react";

const ASPECT_OPTIONS = [
  { label: "16:9 (Berita/Hero)", value: 16 / 9 },
  { label: "4:3 (Galeri)", value: 4 / 3 },
  { label: "4:5 (Feed IG)", value: 4 / 5 },
  { label: "1:1 (Logo/Persegi)", value: 1 },
];

async function getCroppedBlob(imageSrc, pixelCrop) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = imageSrc;
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });

  const canvas = document.createElement("canvas");
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;
  const ctx = canvas.getContext("2d");

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) return reject(new Error("Gagal memproses gambar."));
        resolve(blob);
      },
      "image/jpeg",
      0.92
    );
  });
}

export default function ImageCropModal({
  imageSrc,
  defaultAspect = 16 / 9,
  allowAspectSwitch = true,
  onCancel,
  onComplete,
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState(defaultAspect);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    setAspect(defaultAspect);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
  }, [defaultAspect, imageSrc]);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  if (!imageSrc) return null;

  const handleSaveCrop = async () => {
    if (!croppedAreaPixels) return;
    try {
      setProcessing(true);
      const blob = await getCroppedBlob(imageSrc, croppedAreaPixels);
      const file = new File([blob], `bqa-upload-${Date.now()}.jpg`, {
        type: "image/jpeg",
      });
      await onComplete(file);
    } catch (err) {
      alert(err.message || "Gagal memotong gambar.");
    } finally {
      setProcessing(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-3 sm:p-5"
      onClick={processing ? undefined : onCancel}
    >
      <div
        className="my-auto flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-base font-bold text-slate-900">
            Sesuaikan & Potong Gambar
          </h3>
          <button
            type="button"
            disabled={processing}
            onClick={onCancel}
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="relative h-64 w-full bg-slate-900 sm:h-80">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>

          <div className="space-y-4 bg-slate-50 p-4 sm:p-5">
            {allowAspectSwitch && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">
                  Rasio:
                </span>
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setAspect(opt.value)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                      Math.abs(aspect - opt.value) < 0.01
                        ? "bg-[#062C22] text-amber-300"
                        : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-3">
              <ZoomIn className="h-4 w-4 text-slate-500" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[#062C22]"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-1">
              <button
                type="button"
                disabled={processing}
                onClick={onCancel}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={processing}
                onClick={handleSaveCrop}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#062C22] px-4 py-2 text-sm font-bold text-amber-300 hover:bg-[#041E17] disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                {processing ? "Mengunggah..." : "Potong & Unggah"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
