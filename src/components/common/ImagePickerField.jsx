import React, { useRef, useState, useEffect } from "react";
import { Upload, Crop, Loader2, Trash2 } from "lucide-react";
import ImageCropModal from "./ImageCropModal";
import { uploadImageToCloudinary } from "../../utils/cloudinary";

export default function ImagePickerField({
  label = "Gambar",
  value = "",
  onChange,
  defaultAspect = 16 / 9,
  allowAspectSwitch = true,
  onNotify,
  askConfirm,
}) {
  const inputRef = useRef(null);
  const [cropSrc, setCropSrc] = useState("");
  const [isObjectUrl, setIsObjectUrl] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    return () => {
      if (cropSrc && isObjectUrl) {
        URL.revokeObjectURL(cropSrc);
      }
    };
  }, [cropSrc, isObjectUrl]);

  const closeCropper = () => {
    if (cropSrc && isObjectUrl) {
      URL.revokeObjectURL(cropSrc);
    }
    setCropSrc("");
    setIsObjectUrl(false);
  };

  const handleSelectFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      onNotify?.("error", "File harus berupa gambar (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      onNotify?.("error", "Ukuran gambar maksimal 8 MB.");
      return;
    }

    const objUrl = URL.createObjectURL(file);
    setCropSrc(objUrl);
    setIsObjectUrl(true);
  };

  const handleUploadOriginalDirect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      setUploading(true);
      const url = await uploadImageToCloudinary(file);
      onChange(url);
      onNotify?.("success", "Logo/gambar asli berhasil diunggah tanpa diubah.");
    } catch (err) {
      onNotify?.("error", err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleCropDone = async (croppedFile) => {
    try {
      setUploading(true);
      closeCropper();
      const url = await uploadImageToCloudinary(croppedFile);
      onChange(url);
      onNotify?.("success", "Gambar berhasil diunggah ke Cloudinary.");
    } catch (err) {
      onNotify?.("error", err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteImage = () => {
    const doRemove = () => {
      onChange("");
      onNotify?.("success", `Gambar "${label}" dihapus dari field.`);
    };

    if (typeof askConfirm === "function") {
      askConfirm({
        title: `Hapus ${label}?`,
        message: `Apakah Anda yakin ingin menghapus gambar pada "${label}"?`,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: doRemove,
      });
    } else if (window.confirm(`Apakah Anda yakin ingin menghapus gambar pada "${label}"?`)) {
      doRemove();
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wide text-slate-700">
        {label}
      </label>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center">
        {value ? (
          <img
            src={value}
            alt={label}
            className="h-20 w-28 shrink-0 rounded-lg border border-slate-200 bg-black/80 object-contain"
          />
        ) : (
          <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-xs text-slate-400">
            Belum ada foto
          </div>
        )}

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleSelectFile}
            className="hidden"
          />

          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#062C22] px-3 py-2 text-xs font-bold text-amber-300 hover:bg-[#041E17] disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            {uploading ? "Mengunggah..." : "Pilih & Crop Gambar"}
          </button>

          {!allowAspectSwitch && (
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
              <span>Unggah Asli (Tanpa Crop)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadOriginalDirect}
                className="hidden"
              />
            </label>
          )}

          {value && (
            <>
              <button
                type="button"
                disabled={uploading}
                onClick={() => {
                  setCropSrc(value);
                  setIsObjectUrl(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Crop className="h-3.5 w-3.5" />
                Crop Ulang
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={handleDeleteImage}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Atau tempel URL gambar langsung (https://...)"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 focus:border-[#062C22] focus:outline-none"
      />

      <ImageCropModal
        imageSrc={cropSrc}
        defaultAspect={defaultAspect}
        allowAspectSwitch={allowAspectSwitch}
        onCancel={closeCropper}
        onComplete={handleCropDone}
      />
    </div>
  );
}
