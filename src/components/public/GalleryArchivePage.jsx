import React, { useMemo, useState } from "react";
import { ArrowLeft, ZoomIn, Images } from "lucide-react";

const DEFAULT_CATEGORIES = ["Semua", "Kegiatan", "Fasilitas", "Acara"];

export default function GalleryArchivePage({
  gallery = [],
  identity = {},
  onSelectPhoto,
  onBackHome,
}) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = useMemo(() => {
    const dynamicCats = Array.from(
      new Set((gallery || []).map((item) => item?.category).filter(Boolean))
    );
    return Array.from(new Set([...DEFAULT_CATEGORIES, ...dynamicCats]));
  }, [gallery]);

  const filteredPhotos = useMemo(() => {
    const list = Array.isArray(gallery) ? gallery : [];
    if (selectedCategory === "Semua") return list;
    return list.filter(
      (item) =>
        (item?.category || "").toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [gallery, selectedCategory]);

  return (
    <section className="min-h-screen bg-[#FAF9F6] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#062C22]">
              <Images className="h-3.5 w-3.5" />
              Arsip Dokumentasi {identity?.name || "Pondok BQA Pucung"}
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Galeri Lengkap Santri & Kegiatan
            </h1>
            <p className="text-sm text-slate-600">
              Menampilkan seluruh dokumentasi kegiatan, fasilitas, dan acara santri. Klik foto untuk memperbesar.
            </p>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active =
                selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-[#062C22] text-amber-300 shadow-xs"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-slate-500">
            Total: {filteredPhotos.length} foto
          </p>
        </div>

        {filteredPhotos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            Belum ada foto galeri pada kategori{" "}
            <span className="font-bold text-slate-700">{selectedCategory}</span>.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, idx) => (
              <div
                key={photo.id || idx}
                onClick={() => onSelectPhoto?.(photo)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={photo.imageUrl}
                    alt={photo.title || `Galeri ${idx + 1}`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  {photo.category && (
                    <span className="absolute left-3 top-3 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-slate-950">
                      {photo.category}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-xs transition group-hover:scale-110">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>

                <div className="p-4">
                  <h2 className="line-clamp-2 text-sm font-bold text-slate-900">
                    {photo.title || "Dokumentasi Santri"}
                  </h2>
                  {photo.caption && (
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}