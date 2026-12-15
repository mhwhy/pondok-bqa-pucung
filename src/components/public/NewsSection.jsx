import React, { useState, useMemo } from "react";
import { Calendar, ArrowRight } from "lucide-react";

export default function NewsSection({ news = [], onSelectNews }) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = useMemo(() => {
    const set = new Set(["Semua"]);
    news.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set);
  }, [news]);

  const filteredNews = useMemo(() => {
    if (selectedCategory === "Semua") return news;
    return news.filter((item) => item.category === selectedCategory);
  }, [news, selectedCategory]);

  return (
    <section
      id="berita"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#062C22]">
              Kabar Pesantren
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Berita & Pengumuman Terbaru
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-[#062C22] text-amber-300"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectNews?.(item)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F6] shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md"
            >
              {item.imageUrl && (
                <div className="aspect-video w-full overflow-hidden bg-slate-200">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="rounded-md bg-amber-100 px-2.5 py-0.5 font-bold text-amber-900">
                    {item.category || "Berita"}
                  </span>
                  {item.date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 group-hover:text-[#062C22]">
                  {item.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>

                <div className="mt-auto pt-4">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#062C22] group-hover:text-amber-700">
                    Baca Selengkapnya
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}