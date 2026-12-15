import React from "react";
import { Compass, Target, CheckCircle2 } from "lucide-react";

export default function ProfileSection({ profile }) {
  if (!profile) return null;

  return (
    <section id="profil" className="bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Statistik Ringkas */}
        {Array.isArray(profile.stats) && profile.stats.length > 0 && (
          <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.stats.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  {item.label}
                </p>
                <p className="mt-1.5 text-lg font-bold text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tentang Pondok */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#062C22]">
              Profil Lembaga
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {profile.aboutTitle || "Tentang Pondok BQA Pucung"}
            </h2>
            {(profile.aboutParagraphs || []).map((para, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-600"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Visi & Misi */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-amber-400/40 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#062C22]">
                <Compass className="h-5 w-5 text-amber-600" />
                <h3 className="text-lg font-bold">Visi Pondok</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {profile.vision}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#062C22]">
                <Target className="h-5 w-5 text-amber-600" />
                <h3 className="text-lg font-bold">Misi Pondok</h3>
              </div>
              <ul className="mt-3 space-y-2.5">
                {(profile.missions || []).map((misi, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{misi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}