import React from "react";
import { ExternalLink, MessageCircle, Sparkles, MapPin } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function HeroSection({ identity, psb }) {
  const waUrl = buildWhatsAppUrl(
    identity?.whatsappNumber,
    identity?.whatsappDefaultMessage
  );

  const statusBadgeStyle =
    psb?.status === "open"
      ? "bg-amber-400/15 text-amber-300 border-amber-400/40"
      : psb?.status === "upcoming"
      ? "bg-emerald-400/15 text-emerald-200 border-emerald-400/40"
      : "bg-slate-400/15 text-slate-200 border-slate-400/40";

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-[#062C22] via-[#05241C] to-[#041E17] text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        {/* Kolom Teks */}
        <div className="lg:col-span-7 space-y-6">
          {psb?.badgeText && (
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusBadgeStyle}`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>{psb.badgeText}</span>
            </div>
          )}

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {identity?.name || "Pondok BQA Pucung"}{" "}
            <span className="block mt-1.5 text-xl font-semibold text-amber-400 sm:text-2xl">
              {identity?.tagline}
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-emerald-100/85 sm:text-lg">
            {identity?.subTagline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            {psb?.googleFormUrl && (
              <a
                href={psb.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-[#041E17] shadow-lg transition hover:bg-amber-300"
              >
                <span>Daftar Santri Baru (Google Form)</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-900/50 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>Chat Admin WhatsApp</span>
            </a>
          </div>

          {identity?.address && (
            <div className="flex items-center gap-2 pt-2 text-xs text-emerald-200/75 sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{identity.address}</span>
            </div>
          )}
        </div>

        {/* Kolom Foto Utama */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-amber-400/30 bg-black/30 shadow-2xl ring-1 ring-white/10">
            {identity?.heroImageUrl ? (
              <img
                src={identity.heroImageUrl}
                alt={identity?.name || "Pondok BQA Pucung"}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-emerald-950 text-sm text-emerald-300/70">
                Foto Utama Pondok BQA Pucung
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}