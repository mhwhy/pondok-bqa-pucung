import React, { useState, useEffect, useCallback } from "react";
import {
  ExternalLink,
  MessageCircle,
  Sparkles,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function HeroSection({ identity, psb, slides = [] }) {
  const slideList =
    slides.length > 0
      ? slides
      : [
          {
            id: "default-slide",
            badge: psb?.badgeText || "Penerimaan Santri Baru Dibuka",
            title: identity?.name || "Pondok BQA Pucung",
            subtitle: identity?.tagline || "",
            description: identity?.subTagline || "",
            imageUrl: identity?.heroImageUrl || "",
            sideImageUrl: identity?.heroImageUrl || "",
          },
        ];

  const [activeIdx, setActiveIdx] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % slideList.length);
  }, [slideList.length]);

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + slideList.length) % slideList.length);
  }, [slideList.length]);

  useEffect(() => {
    if (slideList.length <= 1) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide, slideList.length]);

  const current = slideList[activeIdx] || slideList[0];
  const waUrl = buildWhatsAppUrl(
    identity?.whatsappNumber,
    identity?.whatsappDefaultMessage
  );

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#041E17] text-white"
    >
      {/* Latar Belakang Slide dengan Transisi Halus */}
      {current.imageUrl && (
        <img
          key={`bg-${current.id}-${activeIdx}`}
          src={current.imageUrl}
          alt={current.title}
          className="absolute inset-0 h-full w-full object-cover opacity-20 transition-all duration-700 animate-fade-in"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#041E17] via-[#062C22]/95 to-[#041E17]/85" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
        {/* Konten Teks Slide */}
        <div
          key={`text-${current.id}-${activeIdx}`}
          className="lg:col-span-7 space-y-5 animate-hero-slide"
        >
          {(current.badge || psb?.badgeText) && (
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-bold text-amber-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>{current.badge || psb?.badgeText}</span>
            </div>
          )}

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {current.title || identity?.name}
            {current.subtitle && (
              <span className="mt-2 block text-lg font-semibold text-amber-400 sm:text-2xl">
                {current.subtitle}
              </span>
            )}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-emerald-100/85 sm:text-base lg:text-lg">
            {current.description || identity?.subTagline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            {psb?.googleFormUrl && (
              <a
                href={psb.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-[#041E17] shadow-lg transition hover:bg-amber-300 active:scale-95"
              >
                <span>Daftar Sekarang</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-900/60 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800 active:scale-95"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>Hubungi Kami</span>
            </a>
          </div>

          {identity?.address && (
            <div className="flex items-center gap-2 pt-1 text-xs text-emerald-200/75 sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{identity.address}</span>
            </div>
          )}
        </div>

        {/* Kartu Visual Samping Slide */}
        <div className="lg:col-span-5">
          <div
            key={`img-${current.id}-${activeIdx}`}
            className="overflow-hidden rounded-2xl border border-amber-400/35 bg-black/40 shadow-2xl ring-1 ring-white/10 animate-hero-slide"
          >
            {current.sideImageUrl || current.imageUrl ? (
              <img
                src={current.sideImageUrl || current.imageUrl}
                alt={current.title}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-emerald-950 text-sm text-emerald-300/70">
                Pondok BQA Pucung
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tombol Geser Kiri/Kanan & Indikator Slide */}
      {slideList.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide sebelumnya"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/45 p-2.5 text-white backdrop-blur-xs transition hover:border-amber-400 hover:bg-black/70 hover:text-amber-300"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide berikutnya"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/45 p-2.5 text-white backdrop-blur-xs transition hover:border-amber-400 hover:bg-black/70 hover:text-amber-300"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="relative z-10 flex items-center justify-center gap-2 pb-6">
            {slideList.map((s, i) => (
              <button
                key={s.id || i}
                type="button"
                onClick={() => setActiveIdx(i)}
                aria-label={`Ke slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === activeIdx
                    ? "w-8 bg-amber-400"
                    : "w-2.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}