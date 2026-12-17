import React, { useMemo, useState } from "react";
import { ArrowRight, ZoomIn } from "lucide-react";

const CATEGORIES = ["Semua", "Kegiatan", "Fasilitas", "Acara"];

export default function GallerySection({
  gallery = [],
  onSelectPhoto,
  onOpenGalleryPage,
}) {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [isPaused, setIsPaused] = useState(false);

  const visibleCategories = useMemo(() => {
    const extra = Array.from(
      new Set((gallery || []).map((g) => g?.category).filter(Boolean))
    );
    return Array.from(new Set([...CATEGORIES, ...extra]));
  }, [gallery]);

  // Maksimal 6 foto di slider beranda
  const sixSlides = useMemo(() => {
    const list = Array.isArray(gallery) ? gallery : [];
    const filtered =
      activeCategory === "Semua"
        ? list
        : list.filter(
            (item) =>
              (item?.category || "").toLowerCase() ===
              activeCategory.toLowerCase()
          );
    return filtered.slice(0, 6);
  }, [gallery, activeCategory]);

  // Gandakan array 6 foto agar animasi geser horizontal menyambung mulus
  const marqueeItems = useMemo(() => {
    if (sixSlides.length === 0) return [];
    return sixSlides.length > 1 ? [...sixSlides, ...sixSlides] : sixSlides;
  }, [sixSlides]);

  return (
    <section id="galeri" className="border-t border-amber-900/10 bg-[#F3EFE6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-900">
              Galeri Foto
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Dokumentasi Kegiatan Santri
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Arahkan kursor ke foto untuk menjeda, atau klik foto untuk memperbesar. (Menampilkan 6 sorotan utama)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {visibleCategories.map((cat) => {
              const isActive =
                activeCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    isActive
                      ? "bg-[#062C22] text-amber-300"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {sixSlides.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            Belum ada foto dokumentasi untuk kategori ini.
          </div>
        ) : (
          <div
            className="relative mt-8 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="flex w-max gap-5 py-1"
              style={{
                animation:
                  sixSlides.length > 1
                    ? "bqaGalleryMarquee 28s linear infinite"
                    : "none",
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {marqueeItems.map((item, idx) => (
                <div
                  key={`${item.id || idx}-${idx}`}
                  onClick={() => onSelectPhoto?.(item)}
                  className="group relative h-56 w-72 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs sm:h-64 sm:w-80"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title || "Dokumentasi Santri"}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {item.category && (
                    <span className="absolute left-3 top-3 rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                      {item.category}
                    </span>
                  )}

                  <span className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-90 transition group-hover:scale-110">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <p className="line-clamp-1 text-sm font-bold">
                      {item.title || "Kegiatan Santri"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tombol Lihat Semuanya di Bawah Slider */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onOpenGalleryPage}
            className="inline-flex items-center gap-2 rounded-xl bg-[#062C22] px-6 py-3 text-sm font-bold text-amber-300 shadow-sm transition hover:bg-[#041E17] active:scale-95"
          >
            <span>Lihat Semuanya</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bqaGalleryMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}


