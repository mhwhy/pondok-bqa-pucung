import React from "react";
import { X, Calendar } from "lucide-react";

export default function DetailModals({
  selectedNews,
  onCloseNews,
  selectedPhoto,
  onClosePhoto,
}) {
  return (
    <>
      {/* Modal Baca Artikel Berita */}
      {selectedNews && (
        <div
          onClick={onCloseNews}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded bg-amber-100 px-2.5 py-0.5 font-bold text-amber-900">
                  {selectedNews.category || "Berita"}
                </span>
                {selectedNews.date && (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {selectedNews.date}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onCloseNews}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedNews.imageUrl && (
  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
    <img
      src={selectedNews.imageUrl}
      alt={selectedNews.title}
      className="max-h-[70vh] w-full object-contain"
    />
  </div>
)}

            <div className="p-6 space-y-4">
              <h3 className="text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
                {selectedNews.title}
              </h3>

              {(selectedNews.content || "")
                .split(/\n+/)
                .filter(Boolean)
                .map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-700 sm:text-base"
                  >
                    {para}
                  </p>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Galeri Foto */}
      {selectedPhoto && (
        <div
          onClick={onClosePhoto}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-slate-950 text-white shadow-2xl ring-1 ring-white/15"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {selectedPhoto.category || "Galeri"}
                </span>
                <h3 className="text-sm font-bold text-white sm:text-base">
                  {selectedPhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClosePhoto}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.title}
              className="max-h-[75vh] w-full bg-black object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}