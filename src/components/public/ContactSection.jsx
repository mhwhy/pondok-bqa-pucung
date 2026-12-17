import React from "react";
import { MapPin, MessageCircle, ExternalLink } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function ContactSection({ identity, psb }) {
  const waUrl = buildWhatsAppUrl(
    identity?.whatsappNumber,
    identity?.whatsappDefaultMessage
  );

  return (
    <section
      id="kontak"
      className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-md space-y-4"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#062C22]">
              Hubungi Kami
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Lokasi & Kontak Admin
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Silakan hubungi Admin Pondok BQA Pucung untuk informasi lebih
              lanjut mengenai pendaftaran santri baru, kunjungan wali santri,
              maupun kegiatan pesantren.
            </p>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#062C22]" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500">
                    Alamat Pondok
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800">
                    {identity?.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat Admin WhatsApp
                </a>

                {psb?.googleFormUrl && (
                  <a
                    href={psb.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#041E17] transition hover:bg-amber-300"
                  >
                    Form PSB Online
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {identity?.mapsEmbedUrl ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <iframe
                  src={identity.mapsEmbedUrl}
                  title="Peta Lokasi Pondok BQA Pucung"
                  className="h-80 w-full border-0 sm:h-96"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="flex h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#FAF9F6] p-6 text-center">
                <MapPin className="h-8 w-8 text-[#062C22]/60" />
                <p className="mt-2 text-sm font-bold text-slate-800">
                  {identity?.name || "Pondok BQA Pucung"}
                </p>
                <p className="mt-1 max-w-md text-xs text-slate-600">
                  {identity?.address}
                </p>
                <p className="mt-3 text-[11px] text-slate-400">
                  Tautan embed Google Maps bisa ditambahkan kapan saja lewat Admin CMS.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}