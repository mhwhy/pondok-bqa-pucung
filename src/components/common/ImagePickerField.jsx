import React, { useRef, useState, useEffect } from "react";
import { Upload, Crop, Loader2, Trash2 } from "lucide-react";
import heic2any from "heic2any";
import ImageCropModal from "./ImageCropModal";
import { uploadImageToCloudinary } from "../../utils/cloudinary";

function isHeicFile(file) {
  const name = (file?.name || "").toLowerCase();
  const type = (file?.type || "").toLowerCase();
  return (
    name.endsWith(".heic") ||
    name.endsWith(".heif") ||
    type === "image/heic" ||
    type === "image/heif"
  );
}

async function convertHeicIfNeeded(file) {
  if (!isHeicFile(file)) return file;

  const convertedBlob = await heic2any({
    blob: file,
    toType: "image/jpeg",
    quality: 0.9,
  });

  const resultBlob = Array.isArray(convertedBlob)
    ? convertedBlob[0]
    : convertedBlob;

  const newName = (file.name || "photo.heic").replace(/\.(heic|heif)$/i, ".jpg");
  return new File([resultBlob], newName, { type: "image/jpeg" });
}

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
  const [converting, setConverting] = useState(false);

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

  const handleSelectFile = async (e) => {
    const rawFile = e.target.files?.[0];
    e.target.value = "";
    if (!rawFile) return;

    const heic = isHeicFile(rawFile);
    if (!rawFile.type.startsWith("image/") && !heic) {
      onNotify?.("error", "File harus berupa gambar (JPG, PNG, WEBP, HEIC).");
      return;
    }
    if (rawFile.size > 15 * 1024 * 1024) {
      onNotify?.("error", "Ukuran gambar maksimal 15 MB.");
      return;
    }

    try {
      let processedFile = rawFile;
      if (heic) {
        setConverting(true);
        onNotify?.("success", "Mengonversi foto HEIC agar bisa dipotong...");
        processedFile = await convertHeicIfNeeded(rawFile);
      }

      const objUrl = URL.createObjectURL(processedFile);
      setCropSrc(objUrl);
      setIsObjectUrl(true);
    } catch {
      onNotify?.(
        "error",
        "Gagal memproses file HEIC. Coba ubah ke JPG atau pilih foto lain."
      );
    } finally {
      setConverting(false);
    }
  };

  const handleUploadOriginalDirect = async (e) => {
    const rawFile = e.target.files?.[0];
    e.target.value = "";
    if (!rawFile) return;

    const heic = isHeicFile(rawFile);
    if (!rawFile.type.startsWith("image/") && !heic) {
      onNotify?.("error", "File harus berupa gambar (JPG, PNG, WEBP, HEIC).");
      return;
    }

    try {
      setUploading(true);
      const fileToUpload = heic ? await convertHeicIfNeeded(rawFile) : rawFile;
      const url = await uploadImageToCloudinary(fileToUpload);
      onChange(url);
      onNotify?.("success", "Logo/gambar asli berhasil diunggah.");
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
    } else if (
      window.confirm(`Apakah Anda yakin ingin menghapus gambar pada "${label}"?`)
    ) {
      doRemove();
    }
  };

  const isBusy = uploading || converting;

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
            accept="image/*,.heic,.heif"
            onChange={handleSelectFile}
            className="hidden"
          />

          <button
            type="button"
            disabled={isBusy}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#062C22] px-3 py-2 text-xs font-bold text-amber-300 hover:bg-[#041E17] disabled:opacity-50"
          >
            {isBusy ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            {converting
              ? "Memproses HEIC..."
              : uploading
              ? "Mengunggah..."
              : "Pilih & Crop Gambar"}
          </button>

          {!allowAspectSwitch && (
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
              <span>Unggah Asli (Tanpa Crop)</span>
              <input
                type="file"
                accept="image/*,.heic,.heif"
                onChange={handleUploadOriginalDirect}
                className="hidden"
              />
            </label>
          )}

          {value && (
            <>
              <button
                type="button"
                disabled={isBusy}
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
                disabled={isBusy}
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
