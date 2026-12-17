import React from "react";
import { Plus, Trash2 } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";

export default function NewsTab({ data, onChange, onNotify, askConfirm }) {
  const newsList = data.news || [];

  const handleAdd = () => {
    const today = new Date().toISOString().slice(0, 10);
    onChange((prev) => ({
      ...prev,
      news: [
        {
          id: `news-${Date.now()}`,
          title: "Judul Berita Kegiatan Pondok",
          category: "Kegiatan",
          date: today,
          summary: "Ringkasan singkat berita...",
          content: "Isi lengkap berita kegiatan...",
          imageUrl: "",
        },
        ...(prev.news || []),
      ],
    }));
    onNotify?.("success", "Draft berita baru ditambahkan.");
  };

  const handleUpdate = (id, patch) => {
    onChange((prev) => ({
      ...prev,
      news: (prev.news || []).map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemove = (item) => {
    const doDelete = () => {
      onChange((prev) => ({
        ...prev,
        news: (prev.news || []).filter((n) => n.id !== item.id),
      }));
      onNotify?.("success", "Berita dihapus.");
    };

    if (askConfirm) {
      askConfirm({
        title: "Hapus Berita?",
        message: `Yakin ingin menghapus berita "${item.title}"?`,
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
            Berita & Pengumuman
          </h2>
          <p className="text-xs text-slate-500">
            Publikasikan kabar kegiatan santri dan pengumuman pondok.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#062C22] px-4 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
        >
          <Plus className="h-4 w-4" /> Tulis Berita
        </button>
      </div>

      <div className="space-y-5">
        {newsList.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 transition-all duration-200 animate-modal-pop"
          >
            <div className="flex items-start justify-between gap-3">
              <input
                type="text"
                value={item.title}
                onChange={(e) => handleUpdate(item.id, { title: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <button
                type="button"
                onClick={() => handleRemove(item)}
                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Kategori
                </label>
                <select
                  value={item.category || "Kegiatan"}
                  onChange={(e) =>
                    handleUpdate(item.id, { category: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Prestasi">Prestasi</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={item.date || ""}
                  onChange={(e) =>
                    handleUpdate(item.id, { date: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Ringkasan Singkat
              </label>
              <textarea
                rows={2}
                value={item.summary}
                onChange={(e) =>
                  handleUpdate(item.id, { summary: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Isi Artikel Lengkap
              </label>
              <textarea
                rows={4}
                value={item.content}
                onChange={(e) =>
                  handleUpdate(item.id, { content: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <ImagePickerField
              label="Thumbnail Berita (16:9) / 4:5 Feed IG)"
              value={item.imageUrl || ""}
              defaultAspect={16 / 9}
              onChange={(url) => handleUpdate(item.id, { imageUrl: url })}
              onNotify={onNotify}
            />
          </div>
        ))}
      </div>
    </div>
  );
}