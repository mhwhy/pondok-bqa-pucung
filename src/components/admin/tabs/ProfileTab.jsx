import React from "react";
import { Plus, Trash2 } from "lucide-react";
import ImagePickerField from "../../common/ImagePickerField";

export default function ProfileTab({ data, onChange, onNotify }) {
  const identity = data.identity || {};
  const profile = data.profile || {};

  const updateIdentity = (patch) => {
    onChange((prev) => ({
      ...prev,
      identity: { ...prev.identity, ...patch },
    }));
  };

  const updateProfile = (patch) => {
    onChange((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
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
                onClick={() => {
                  const next = (profile.aboutParagraphs || []).filter(
                    (_, idx) => idx !== i
                  );
                  updateProfile({ aboutParagraphs: next });
                }}
                className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700"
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
                onClick={() => {
                  const next = (profile.missions || []).filter(
                    (_, idx) => idx !== i
                  );
                  updateProfile({ missions: next });
                }}
                className="rounded-lg border border-red-200 bg-red-50 px-2.5 text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}