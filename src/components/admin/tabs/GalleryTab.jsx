import React from "react";
import { Plus, Trash2 } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";

export default function GalleryTab({ data, onChange, onNotify, askConfirm }) {
  const gallery = data.gallery || [];

  const handleAdd = () => {
    onChange((prev) => ({
      ...prev,
      gallery: [
        {
          id: `gal-${Date.now()}`,
          title: "Judul / Keterangan Foto",
          category: "Kegiatan",
          imageUrl: "",
        },
        ...(prev.gallery || []),
      ],
    }));
    onNotify?.("success", "Slot foto galeri baru ditambahkan.");
  };

  const handleUpdate = (id, patch) => {
    onChange((prev) => ({
      ...prev,
      gallery: (prev.gallery || []).map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemove = (photo) => {
    const doDelete = () => {
      onChange((prev) => ({
        ...prev,
        gallery: (prev.gallery || []).filter((item) => item.id !== photo.id),
      }));
      onNotify?.("success", "Foto galeri dihapus.");
    };

    if (askConfirm) {
      askConfirm({
        title: "Hapus Foto Galeri?",
        message: `Yakin ingin menghapus foto "${photo.title}" dari galeri?`,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: doDelete,
      });
    } else {
      doDelete();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Galeri Foto Pondok
          </h2>
          <p className="text-xs text-slate-500">
            Kelola foto kegiatan santri, fasilitas, dan acara pondok.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#062C22] px-4 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
        >
          <Plus className="h-4 w-4" /> Tambah Foto
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {gallery.map((photo) => (
          <div
            key={photo.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 transition-all duration-200 animate-modal-pop"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={photo.title}
                onChange={(e) =>
                  handleUpdate(photo.id, { title: e.target.value })
                }
                placeholder="Judul foto..."
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() => handleRemove(photo)}
                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Kategori Album
              </label>
              <select
                value={photo.category || "Kegiatan"}
                onChange={(e) =>
                  handleUpdate(photo.id, { category: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
              >
                <option value="Kegiatan">Kegiatan</option>
                <option value="Fasilitas">Fasilitas</option>
                <option value="Acara">Acara</option>
              </select>
            </div>

            <ImagePickerField
              label="Foto Galeri (4:3)"
              value={photo.imageUrl || ""}
              defaultAspect={4 / 3}
              onChange={(url) => handleUpdate(photo.id, { imageUrl: url })}
              onNotify={onNotify}
            />
          </div>
        ))}
      </div>
    </div>
  );
}