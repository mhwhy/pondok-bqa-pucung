import React from "react";
import { BookOpen } from "lucide-react";

export default function ProgramsSection({ programs = [] }) {
  return (
    <section
      id="program"
      className="border-y border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
            Kurikulum & Pembinaan
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Program Unggulan Pondok
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Rangkaian pembinaan utama untuk membekali santri dengan ilmu agama,
            hafalan Al-Qur'an, dan karakter mulia.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programs.map((prog) => (
            <div
              key={prog.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F6] shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400/60 hover:shadow-md"
            >
              {prog.imageUrl ? (
                <img
                  src={prog.imageUrl}
                  alt={prog.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="flex h-14 items-center gap-3 border-b border-slate-200/80 bg-[#062C22] px-5 text-amber-400">
                  <BookOpen className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
                    Program Pesantren
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  {prog.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {prog.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}