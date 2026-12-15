import React, { useState } from "react";
import {
  ExternalLink,
  MessageCircle,
  Calendar,
  ClipboardCheck,
  ChevronDown,
  FileText,
} from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function PsbSection({ psb, identity }) {
  const [openFaq, setOpenFaq] = useState(0);

  if (!psb) return null;

  const waUrl = buildWhatsAppUrl(
    identity?.whatsappNumber,
    `Assalamu'alaikum Admin ${identity?.name || "Pondok BQA Pucung"}, saya ingin bertanya seputar Pendaftaran Santri Baru (PSB).`
  );

  const statusText =
    psb.status === "open"
      ? "Pendaftaran Dibuka"
      : psb.status === "upcoming"
      ? "Segera Dibuka"
      : "Pendaftaran Ditutup";

  const statusColor =
    psb.status === "open"
      ? "bg-emerald-100 text-emerald-900 border-emerald-300"
      : psb.status === "upcoming"
      ? "bg-amber-100 text-amber-900 border-amber-300"
      : "bg-slate-200 text-slate-700 border-slate-300";

  return (
    <section id="psb" className="bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header PSB + CTA Google Form */}
        <div className="rounded-3xl bg-[#062C22] p-7 text-white shadow-xl sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full border px-3.5 py-1 text-xs font-bold ${statusColor}`}
            >
              {statusText}
            </span>
            {psb.badgeText && (
              <span className="text-xs font-medium text-amber-300">
                {psb.badgeText}
              </span>
            )}
          </div>

          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-3">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {psb.title || "Informasi Pendaftaran Santri Baru (PSB)"}
              </h2>
              <p className="text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                {psb.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              {psb.googleFormUrl && (
                <a
                  href={psb.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-[#041E17] shadow-md transition hover:bg-amber-300"
                >
                  <span>Isi Formulir (Google Form)</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-900/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Konsultasi Admin WA</span>
              </a>

              {psb.brochureUrl && (
                <a
                  href={psb.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-emerald-100 transition hover:bg-white/10"
                >
                  <FileText className="h-4 w-4 text-amber-300" />
                  <span>Lihat Brosur PSB</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Jadwal & Syarat */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Jadwal */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5 text-[#062C22]">
              <Calendar className="h-5 w-5 text-amber-600" />
              <h3 className="text-lg font-bold">Jadwal & Tahapan PSB</h3>
            </div>
            <div className="mt-4 divide-y divide-slate-100">
              {(psb.schedules || []).map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-semibold text-slate-800">
                    {item.label}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Syarat */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5 text-[#062C22]">
              <ClipboardCheck className="h-5 w-5 text-amber-600" />
              <h3 className="text-lg font-bold">Persyaratan Pendaftaran</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {(psb.requirements || []).map((req, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ PSB */}
        {Array.isArray(psb.faqs) && psb.faqs.length > 0 && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h3>
            <div className="mt-4 divide-y divide-slate-200">
              {psb.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm font-bold text-slate-800 sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 pr-6 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}