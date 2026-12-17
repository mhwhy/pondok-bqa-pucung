import React from "react";
import { Plus, Trash2 } from "lucide-react";

export default function PsbTab({ data, onChange, onNotify, askConfirm }) {
  const psb = data?.psb || {};

  const updatePsb = (patch) => {
    onChange((prev) => ({
      ...prev,
      psb: { ...(prev?.psb || {}), ...patch },
    }));
  };

  const confirmDelete = (title, message, execute) => {
    if (typeof askConfirm === "function") {
      askConfirm({
        title,
        message,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: execute,
      });
    } else if (window.confirm(message)) {
      execute();
    }
  };

  return (
    <div className="space-y-6">
      {/* Pengaturan Utama PSB */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Pengaturan Pendaftaran Santri Baru (PSB)
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Status Pendaftaran
            </label>
            <select
              value={psb.status || "open"}
              onChange={(e) => updatePsb({ status: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="open">Dibuka (Open)</option>
              <option value="closed">Ditutup (Closed)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Teks Badge PSB
            </label>
            <input
              type="text"
              value={psb.badgeText || ""}
              onChange={(e) => updatePsb({ badgeText: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Judul Bagian PSB
          </label>
          <input
            type="text"
            value={psb.title || ""}
            onChange={(e) => updatePsb({ title: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Deskripsi PSB
          </label>
          <textarea
            rows={3}
            value={psb.description || ""}
            onChange={(e) => updatePsb({ description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Link Google Form Pendaftaran
            </label>
            <input
              type="url"
              value={psb.googleFormUrl || ""}
              onChange={(e) => updatePsb({ googleFormUrl: e.target.value })}
              placeholder="https://forms.gle/..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Link Brosur PSB (Opsional)
            </label>
            <input
              type="url"
              value={psb.brochureUrl || ""}
              onChange={(e) => updatePsb({ brochureUrl: e.target.value })}
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Jadwal & Tahapan PSB */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Jadwal & Tahapan PSB
            </h3>
            <p className="text-xs text-slate-500">
              Kelola tahapan pendaftaran dan jadwal/keterangan waktunya.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updatePsb({
                schedules: [
                  ...(psb.schedules || []),
                  { label: "Tahapan Baru", date: "Keterangan Jadwal" },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-xl bg-[#062C22] px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Jadwal
          </button>
        </div>

        <div className="space-y-3">
          {(psb.schedules || []).map((item, i) => (
            <div
              key={i}
              className="grid gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-12 sm:items-center"
            >
              <input
                type="text"
                value={item.label || ""}
                onChange={(e) => {
                  const next = [...(psb.schedules || [])];
                  next[i] = { ...next[i], label: e.target.value };
                  updatePsb({ schedules: next });
                }}
                placeholder="Nama tahapan (misal: Pendaftaran Online)"
                className="sm:col-span-6 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
              />
              <input
                type="text"
                value={item.date || ""}
                onChange={(e) => {
                  const next = [...(psb.schedules || [])];
                  next[i] = { ...next[i], date: e.target.value };
                  updatePsb({ schedules: next });
                }}
                placeholder="Jadwal / Keterangan"
                className="sm:col-span-5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-emerald-800 font-medium"
              />
              <div className="flex justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() =>
                    confirmDelete(
                      "Hapus Jadwal PSB?",
                      `Apakah Anda yakin ingin menghapus jadwal "${
                        item.label || `Tahapan #${i + 1}`
                      }"?`,
                      () => {
                        const next = (psb.schedules || []).filter(
                          (_, idx) => idx !== i
                        );
                        updatePsb({ schedules: next });
                        onNotify?.("success", "Jadwal PSB dihapus.");
                      }
                    )
                  }
                  className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 active:scale-95"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Persyaratan Pendaftaran */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            Persyaratan Pendaftaran
          </h3>
          <button
            type="button"
            onClick={() =>
              updatePsb({
                requirements: [...(psb.requirements || []), ""],
              })
            }
            className="inline-flex items-center gap-1 rounded-xl bg-[#062C22] px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Syarat
          </button>
        </div>

        <div className="space-y-2.5">
          {(psb.requirements || []).map((req, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={req}
                onChange={(e) => {
                  const next = [...(psb.requirements || [])];
                  next[i] = e.target.value;
                  updatePsb({ requirements: next });
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  confirmDelete(
                    "Hapus Persyaratan?",
                    `Apakah Anda yakin ingin menghapus syarat "${
                      req || `Syarat #${i + 1}`
                    }"?`,
                    () => {
                      const next = (psb.requirements || []).filter(
                        (_, idx) => idx !== i
                      );
                      updatePsb({ requirements: next });
                      onNotify?.("success", "Persyaratan dihapus.");
                    }
                  )
                }
                className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700 transition hover:bg-red-100 active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ PSB */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h3>
          <button
            type="button"
            onClick={() =>
              updatePsb({
                faqs: [
                  ...(psb.faqs || []),
                  { question: "Pertanyaan baru?", answer: "Jawaban..." },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-xl bg-[#062C22] px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#041E17] active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah FAQ
          </button>
        </div>

        <div className="space-y-3">
          {(psb.faqs || []).map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={faq.question || ""}
                  onChange={(e) => {
                    const next = [...(psb.faqs || [])];
                    next[i] = { ...next[i], question: e.target.value };
                    updatePsb({ faqs: next });
                  }}
                  placeholder="Pertanyaan..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
                />
                <button
                  type="button"
                  onClick={() =>
                    confirmDelete(
                      "Hapus FAQ?",
                      `Apakah Anda yakin ingin menghapus FAQ "${
                        faq.question || `FAQ #${i + 1}`
                      }"?`,
                      () => {
                        const next = (psb.faqs || []).filter(
                          (_, idx) => idx !== i
                        );
                        updatePsb({ faqs: next });
                        onNotify?.("success", "Item FAQ dihapus.");
                      }
                    )
                  }
                  className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 active:scale-95"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer || ""}
                onChange={(e) => {
                  const next = [...(psb.faqs || [])];
                  next[i] = { ...next[i], answer: e.target.value };
                  updatePsb({ faqs: next });
                }}
                placeholder="Jawaban..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}