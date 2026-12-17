import React from "react";
import { Plus, Trash2 } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";

export default function ProgramsTab({ data, onChange, onNotify, askConfirm }) {
  const programs = data?.programs || [];

  const handleAdd = () => {
    onChange((prev) => ({
      ...prev,
      programs: [
        ...(prev?.programs || []),
        {
          id: `prog-${Date.now()}`,
          title: "Program Baru",
          description: "Deskripsi singkat program pembinaan santri.",
          imageUrl: "",
        },
      ],
    }));
    onNotify?.("success", "Program baru ditambahkan. Jangan lupa klik Simpan.");
  };

  const handleUpdate = (id, patch) => {
    onChange((prev) => ({
      ...prev,
      programs: (prev?.programs || []).map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleRemove = (prog) => {
    const doDelete = () => {
      onChange((prev) => ({
        ...prev,
        programs: (prev?.programs || []).filter((item) => item.id !== prog.id),
      }));
      onNotify?.("success", `Program "${prog.title}" dihapus.`);
    };

    if (typeof askConfirm === "function") {
      askConfirm({
        title: "Hapus Program?",
        message: `Apakah Anda yakin ingin menghapus program "${prog.title}"?`,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: doDelete,
      });
    } else if (window.confirm(`Apakah Anda yakin ingin menghapus program "${prog.title}"?`)) {
      doDelete();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Program Unggulan Pondok
          </h2>
          <p className="text-xs text-slate-500">
            Kelola daftar program tahfidz, diniyah, atau pembinaan lainnya.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#062C22] px-4 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
        >
          <Plus className="h-4 w-4" /> Tambah Program
        </button>
      </div>

      <div className="grid gap-5">
        {programs.map((prog) => (
          <div
            key={prog.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 transition-all duration-200 animate-modal-pop"
          >
            <div className="flex items-center justify-between gap-3">
              <input
                type="text"
                value={prog.title || ""}
                onChange={(e) => handleUpdate(prog.id, { title: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
              />
              <button
                type="button"
                onClick={() => handleRemove(prog)}
                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <textarea
              rows={2}
              value={prog.description || ""}
              onChange={(e) =>
                handleUpdate(prog.id, { description: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <ImagePickerField
              label="Foto Program (Opsional)"
              value={prog.imageUrl || ""}
              defaultAspect={16 / 9}
              onChange={(url) => handleUpdate(prog.id, { imageUrl: url })}
              onNotify={onNotify}
            />
          </div>
        ))}
      </div>
    </div>
  );
}