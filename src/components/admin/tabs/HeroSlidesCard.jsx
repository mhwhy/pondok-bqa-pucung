import React from "react";
import { Plus, Trash2, SlidersHorizontal } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";

export default function HeroSlidesCard({ data, onChange, onNotify, askConfirm }) {
  const slides = data.heroSlides || [];

  const handleAddSlide = () => {
    onChange((prev) => ({
      ...prev,
      heroSlides: [
        ...(prev.heroSlides || []),
        {
          id: `slide-${Date.now()}`,
          badge: "Info Terbaru Pondok",
          title: "Judul Slide Hero",
          subtitle: "Subjudul singkat pondok",
          description: "Deskripsi singkat yang tampil di bagian utama halaman.",
          imageUrl: prev.identity?.heroImageUrl || "",
          sideImageUrl: prev.identity?.heroImageUrl || "",
        },
      ],
    }));
    onNotify?.("success", "Slide Hero baru ditambahkan.");
  };

  const handleUpdateSlide = (id, patch) => {
    onChange((prev) => ({
      ...prev,
      heroSlides: (prev.heroSlides || []).map((slide) =>
        slide.id === id ? { ...slide, ...patch } : slide
      ),
    }));
  };

  const handleDeleteSlide = (slide) => {
    const doRemove = () => {
      onChange((prev) => ({
        ...prev,
        heroSlides: (prev.heroSlides || []).filter((item) => item.id !== slide.id),
      }));
      onNotify?.("success", `Slide "${slide.title}" dihapus.`);
    };

    if (askConfirm) {
      askConfirm({
        title: "Hapus Slide Hero?",
        message: `Apakah Anda yakin ingin menghapus slide "${slide.title}" dari Hero Section?`,
        confirmLabel: "Ya, Hapus Slide",
        danger: true,
        action: doRemove,
      });
    } else {
      doRemove();
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-5 w-5 text-[#062C22]" />
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Slider & Latar Belakang Hero Section
            </h3>
            <p className="text-xs text-slate-500">
              Atur gambar latar belakang, foto samping, dan teks untuk tiap slide di halaman utama.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddSlide}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#062C22] px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Tambah Slide
        </button>
      </div>

      <div className="space-y-5">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-[#062C22] px-2.5 py-1 text-xs font-bold text-amber-300">
                Slide #{idx + 1}
              </span>

              {slides.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleDeleteSlide(slide)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100 active:scale-95"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus Slide
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Badge / Label Atas
                </label>
                <input
                  type="text"
                  value={slide.badge || ""}
                  onChange={(e) =>
                    handleUpdateSlide(slide.id, { badge: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Judul Utama Slide
                </label>
                <input
                  type="text"
                  value={slide.title || ""}
                  onChange={(e) =>
                    handleUpdateSlide(slide.id, { title: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Subjudul / Tagline Slide
              </label>
              <input
                type="text"
                value={slide.subtitle || ""}
                onChange={(e) =>
                  handleUpdateSlide(slide.id, { subtitle: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Deskripsi Singkat
              </label>
              <textarea
                rows={2}
                value={slide.description || ""}
                onChange={(e) =>
                  handleUpdateSlide(slide.id, { description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ImagePickerField
                label="Foto Latar Belakang Hero (16:9)"
                value={slide.imageUrl || ""}
                defaultAspect={16 / 9}
                onChange={(url) =>
                  handleUpdateSlide(slide.id, { imageUrl: url })
                }
                onNotify={onNotify}
              />

              <ImagePickerField
                label="Foto Kartu Samping Hero (4:3)"
                value={slide.sideImageUrl || ""}
                defaultAspect={4 / 3}
                onChange={(url) =>
                  handleUpdateSlide(slide.id, { sideImageUrl: url })
                }
                onNotify={onNotify}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}