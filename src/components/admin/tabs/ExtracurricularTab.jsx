import React from "react";
import { Plus, Trash2 } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";

export default function ExtracurricularTab({ data, onChange, onNotify, askConfirm }) {
  const list = data.extracurriculars || [];

  const handleAdd = () => {
    onChange((prev) => ({
      ...prev,
      extracurriculars: [
        ...(prev.extracurriculars || []),
        {
          id: `ekskul-${Date.now()}`,
          name: "Ekstrakurikuler Baru",
          category: "Kegiatan Santri",
          description: "Deskripsi kegiatan ekstrakurikuler santri.",
          imageUrl: "",
        },
      ],
    }));
    onNotify?.("success", "Ekstrakurikuler baru ditambahkan.");
  };

  const handleUpdate = (id, patch) => {
    onChange((prev) => ({
      ...prev,
      extracurriculars: (prev.extracurriculars || []).map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemove = (item) => {
    const doDelete = () => {
      onChange((prev) => ({
        ...prev,
        extracurriculars: (prev.extracurriculars || []).filter(
          (x) => x.id !== item.id
        ),
      }));
      onNotify?.("success", `Ekstrakurikuler "${item.name}" dihapus.`);
    };

    if (askConfirm) {
      askConfirm({
        title: "Hapus Ekstrakurikuler?",
        message: `Yakin ingin menghapus ekstrakurikuler "${item.name}"?`,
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
            Ekstrakurikuler Santri
          </h2>
          <p className="text-xs text-slate-500">
            Kelola daftar kegiatan ekstrakurikuler yang tampil di website.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#062C22] px-4 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
        >
          <Plus className="h-4 w-4" /> Tambah Ekskul
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {list.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 animate-modal-pop"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={item.name}
                onChange={(e) => handleUpdate(item.id, { name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-bold"
              />
              <button
                type="button"
                onClick={() => handleRemove(item)}
                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <input
              type="text"
              value={item.category || ""}
              onChange={(e) =>
                handleUpdate(item.id, { category: e.target.value })
              }
              placeholder="Kategori (misal: Olahraga, Seni, Kepemimpinan)"
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
            />

            <textarea
              rows={2}
              value={item.description}
              onChange={(e) =>
                handleUpdate(item.id, { description: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <ImagePickerField
              label="Foto Ekstrakurikuler (4:3)"
              value={item.imageUrl || ""}
              defaultAspect={4 / 3}
              onChange={(url) => handleUpdate(item.id, { imageUrl: url })}
              onNotify={onNotify}
            />
          </div>
        ))}
      </div>
    </div>
  );
}