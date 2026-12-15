import React from "react";
import { Plus, Trash2 } from "lucide-react";

export default function PsbTab({ data, onChange }) {
  const psb = data.psb || {};

  const updatePsb = (patch) => {
    onChange((prev) => ({
      ...prev,
      psb: { ...prev.psb, ...patch },
    }));
  };

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-base font-bold text-slate-900">
        Pengaturan PSB & Tautan Google Form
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
            <option value="open">Dibuka</option>
            <option value="upcoming">Segera Dibuka</option>
            <option value="closed">Ditutup</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Teks Badge Gelombang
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
          Link Google Form Pendaftaran Santri Baru
        </label>
        <input
          type="url"
          value={psb.googleFormUrl || ""}
          onChange={(e) => updatePsb({ googleFormUrl: e.target.value })}
          placeholder="https://docs.google.com/forms/..."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700">
          Penjelasan Singkat PSB
        </label>
        <textarea
          rows={3}
          value={psb.description || ""}
          onChange={(e) => updatePsb({ description: e.target.value })}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      {/* Syarat Pendaftaran */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700">
            Syarat Pendaftaran
          </label>
          <button
            type="button"
            onClick={() =>
              updatePsb({
                requirements: [...(psb.requirements || []), ""],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-bold text-[#062C22]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Syarat
          </button>
        </div>
        {(psb.requirements || []).map((req, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={req}
              onChange={(e) => {
                const next = [...(psb.requirements || [])];
                next[idx] = e.target.value;
                updatePsb({ requirements: next });
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                const next = (psb.requirements || []).filter(
                  (_, i) => i !== idx
                );
                updatePsb({ requirements: next });
              }}
              className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* FAQ PSB */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700">
            FAQ (Pertanyaan Umum Wali Santri)
          </label>
          <button
            type="button"
            onClick={() =>
              updatePsb({
                faqs: [...(psb.faqs || []), { question: "", answer: "" }],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-bold text-[#062C22]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah FAQ
          </button>
        </div>

        {(psb.faqs || []).map((faq, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2"
          >
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Pertanyaan..."
                value={faq.question}
                onChange={(e) => {
                  const next = [...(psb.faqs || [])];
                  next[idx] = { ...next[idx], question: e.target.value };
                  updatePsb({ faqs: next });
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() => {
                  const next = (psb.faqs || []).filter((_, i) => i !== idx);
                  updatePsb({ faqs: next });
                }}
                className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={2}
              placeholder="Jawaban..."
              value={faq.answer}
              onChange={(e) => {
                const next = [...(psb.faqs || [])];
                next[idx] = { ...next[idx], answer: e.target.value };
                updatePsb({ faqs: next });
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}