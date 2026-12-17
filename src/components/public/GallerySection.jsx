import React, { useState, useMemo } from "react";
import { ZoomIn } from "lucide-react";

export default function GallerySection({ gallery = [], onSelectPhoto }) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = useMemo(() => {
    const set = new Set(["Semua"]);
    gallery.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set);
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (selectedCategory === "Semua") return gallery;
    return gallery.filter((item) => item.category === selectedCategory);
  }, [gallery, selectedCategory]);

  // Gandakan daftar agar animasi menyamping terus-menerus tanpa celah kosong
  const infiniteItems = useMemo(() => {
    if (filteredGallery.length === 0) return [];
    return [...filteredGallery, ...filteredGallery];
  }, [filteredGallery]);

  return (
    <section id="galeri" className="overflow-hidden bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              Galeri Foto
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Dokumentasi Kegiatan Santri
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Arahkan kursor ke foto untuk menjeda, atau klik foto untuk memperbesar.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-[#062C22] text-amber-300"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Strip Dokumentasi Bergerak Menyamping Terus-Menerus */}
      {infiniteItems.length > 0 && (
        <div className="mt-9 w-full overflow-hidden">
          <div className="animate-marquee-infinite gap-5 px-4">
            {infiniteItems.map((photo, idx) => (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                onClick={() => onSelectPhoto?.(photo)}
                className="group relative h-56 w-72 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:shadow-lg sm:h-64 sm:w-88"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-[#041E17]">
                      {photo.category || "Dokumentasi"}
                    </span>
                    <ZoomIn className="h-4 w-4 text-white/85" />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm font-bold text-white">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}