import React from "react";
import { Plus, Trash2 } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";
import HeroSlidesCard from "./HeroSlidesCard";

export default function ProfileTab({ data, onChange, onNotify, askConfirm }) {
  const identity = data?.identity || {};
  const profile = data?.profile || {};

  const updateIdentity = (patch) => {
    onChange((prev) => ({
      ...prev,
      identity: { ...(prev?.identity || {}), ...patch },
    }));
  };

  const updateProfile = (patch) => {
    onChange((prev) => ({
      ...prev,
      profile: { ...(prev?.profile || {}), ...patch },
    }));
  };

  const handleRemoveParagraph = (index, text) => {
    const executeDelete = () => {
      const next = (profile.aboutParagraphs || []).filter(
        (_, idx) => idx !== index
      );
      updateProfile({ aboutParagraphs: next });
      onNotify?.("success", "Paragraf tentang pondok dihapus.");
    };

    if (typeof askConfirm === "function") {
      askConfirm({
        title: "Hapus Paragraf Profil?",
        message: `Apakah Anda yakin ingin menghapus paragraf "${
          text?.slice(0, 60) || `Paragraf #${index + 1}`
        }"?`,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: executeDelete,
      });
    } else if (
      window.confirm("Apakah Anda yakin ingin menghapus paragraf ini?")
    ) {
      executeDelete();
    }
  };

  const handleRemoveMission = (index, text) => {
    const executeDelete = () => {
      const next = (profile.missions || []).filter((_, idx) => idx !== index);
      updateProfile({ missions: next });
      onNotify?.("success", "Poin misi dihapus.");
    };
    const handleRemoveStat = (index, labelText) => {
    const executeDelete = () => {
      const next = (profile.stats || []).filter((_, idx) => idx !== index);
      updateProfile({ stats: next });
      onNotify?.("success", "Kotak highlight profil dihapus.");
    };

    if (typeof askConfirm === "function") {
      askConfirm({
        title: "Hapus Kotak Highlight?",
        message: `Apakah Anda yakin ingin menghapus kotak "${
          labelText || `Item #${index + 1}`
        }"?`,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: executeDelete,
      });
    } else if (
      window.confirm("Apakah Anda yakin ingin menghapus kotak highlight ini?")
    ) {
      executeDelete();
    }
  };

    if (typeof askConfirm === "function") {
      askConfirm({
        title: "Hapus Pokok Misi?",
        message: `Apakah Anda yakin ingin menghapus misi "${
          text || `Misi #${index + 1}`
        }"?`,
        confirmLabel: "Ya, Hapus",
        danger: true,
        action: executeDelete,
      });
    } else if (window.confirm("Apakah Anda yakin ingin menghapus misi ini?")) {
      executeDelete();
    }
  };

  return (
    <div className="space-y-8">
      {/* Identitas & Kontak WA */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900">
          Identitas Pondok & Kontak WhatsApp Admin
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Nama Pondok
            </label>
            <input
              type="text"
              value={identity.name || ""}
              onChange={(e) => updateIdentity({ name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Nomor WhatsApp Admin (contoh: 6281234567890)
            </label>
            <input
              type="text"
              value={identity.whatsappNumber || ""}
              onChange={(e) =>
                updateIdentity({ whatsappNumber: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Tagline Utama
          </label>
          <input
            type="text"
            value={identity.tagline || ""}
            onChange={(e) => updateIdentity({ tagline: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Deskripsi Singkat Hero
          </label>
          <textarea
            rows={2}
            value={identity.subTagline || ""}
            onChange={(e) => updateIdentity({ subTagline: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Pesan Otomatis Chat WhatsApp Admin
          </label>
          <textarea
            rows={2}
            value={identity.whatsappDefaultMessage || ""}
            onChange={(e) =>
              updateIdentity({ whatsappDefaultMessage: e.target.value })
            }
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Alamat Pondok
            </label>
            <input
              type="text"
              value={identity.address || ""}
              onChange={(e) => updateIdentity({ address: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              Link Embed Google Maps (Opsional)
            </label>
            <input
              type="url"
              value={identity.mapsEmbedUrl || ""}
              onChange={(e) => updateIdentity({ mapsEmbedUrl: e.target.value })}
              placeholder="https://www.google.com/maps/embed?..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 pt-2">
          <ImagePickerField
            label="Logo Pondok BQA Pucung"
            value={identity.logoUrl || ""}
            defaultAspect={1}
            allowAspectSwitch={false}
            onChange={(url) => updateIdentity({ logoUrl: url })}
            onNotify={onNotify}
          />
          <ImagePickerField
            label="Foto Utama Hero"
            value={identity.heroImageUrl || ""}
            defaultAspect={4 / 3}
            onChange={(url) => updateIdentity({ heroImageUrl: url })}
            onNotify={onNotify}
          />
        </div>
      </div>

      {/* Tentang, Visi & Misi */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900">
          Profil, Visi & Misi Pondok
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Judul Bagian Tentang
          </label>
          <input
            type="text"
            value={profile.aboutTitle || ""}
            onChange={(e) => updateProfile({ aboutTitle: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        {/* Paragraf Tentang */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">
              Paragraf Tentang Pondok
            </label>
            <button
              type="button"
              onClick={() =>
                updateProfile({
                  aboutParagraphs: [...(profile.aboutParagraphs || []), ""],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-bold text-[#062C22]"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Paragraf
            </button>
          </div>
          {(profile.aboutParagraphs || []).map((p, i) => (
            <div key={i} className="flex gap-2">
              <textarea
                rows={2}
                value={p}
                onChange={(e) => {
                  const next = [...(profile.aboutParagraphs || [])];
                  next[i] = e.target.value;
                  updateProfile({ aboutParagraphs: next });
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => handleRemoveParagraph(i, p)}
                className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700 transition hover:bg-red-100 active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Visi */}
        <div>
          <label className="block text-xs font-bold text-slate-700">Visi</label>
          <textarea
            rows={2}
            value={profile.vision || ""}
            onChange={(e) => updateProfile({ vision: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        {/* Misi */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">
              Poin Misi
            </label>
            <button
              type="button"
              onClick={() =>
                updateProfile({ missions: [...(profile.missions || []), ""] })
              }
              className="inline-flex items-center gap-1 text-xs font-bold text-[#062C22]"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Misi
            </button>
          </div>
          {(profile.missions || []).map((m, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={m}
                onChange={(e) => {
                  const next = [...(profile.missions || [])];
                  next[i] = e.target.value;
                  updateProfile({ missions: next });
                }}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => handleRemoveMission(i, m)}
                className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700 transition hover:bg-red-100 active:scale-95"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        {/* Kotak Kecil Highlight Profil (Di Bawah Hero) */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                Kotak Highlight Profil (Di Bawah Hero)
              </label>
              <p className="text-[11px] text-slate-500">
                Contoh: Fokus Pembinaan, Sistem Pendidikan, Pendampingan, Pendaftaran.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateProfile({
                  stats: [
                    ...(profile.stats || []),
                    { label: "Label Baru", value: "Isi Keterangan" },
                  ],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-bold text-[#062C22]"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Kotak
            </button>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {(profile.stats || []).map((stat, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <div className="flex-1 space-y-1.5">
                  <input
                    type="text"
                    value={stat.label || ""}
                    onChange={(e) => {
                      const next = [...(profile.stats || [])];
                      next[i] = { ...next[i], label: e.target.value };
                      updateProfile({ stats: next });
                    }}
                    placeholder="Judul kecil (misal: Fokus Pembinaan)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold uppercase text-slate-700"
                  />
                  <input
                    type="text"
                    value={stat.value || ""}
                    onChange={(e) => {
                      const next = [...(profile.stats || [])];
                      next[i] = { ...next[i], value: e.target.value };
                      updateProfile({ stats: next });
                    }}
                    placeholder="Isi utama (misal: Tahfidz & Diniyah)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveStat(i, stat.label)}
                  className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 transition hover:bg-red-100 active:scale-95"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pengaturan Slide & Latar Belakang Hero */}
      <HeroSlidesCard
        data={data}
        onChange={onChange}
        onNotify={onNotify}
        askConfirm={askConfirm}
      />
    </div>
  );
}
