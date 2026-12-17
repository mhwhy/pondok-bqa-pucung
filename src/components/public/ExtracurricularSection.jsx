import React from "react";
import { Award } from "lucide-react";

export default function ExtracurricularSection({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section
      id="ekstrakurikuler"
      className="bg-[#062C22] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Award className="h-3.5 w-3.5" />
            Pengembangan Bakat & Minat
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Ekstrakurikuler Santri
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-emerald-100/80 sm:text-base">
            Wadah penyaluran bakat, keterampilan, dan aktivitas positif santri di
            luar jam pelajaran utama.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-emerald-700/60 bg-[#041E17] shadow-lg transition hover:-translate-y-1 hover:border-amber-400/60"
            >
              {item.imageUrl && (
                <div className="aspect-[4/3] w-full overflow-hidden bg-black/40">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5">
                {item.category && (
                  <span className="inline-block rounded bg-amber-400/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                    {item.category}
                  </span>
                )}
                <h3 className="mt-2 text-base font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/75 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}