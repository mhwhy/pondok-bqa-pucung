import React from "react";
import { MapPin, Phone, Lock, ExternalLink } from "lucide-react";
import BqaLogo from "./BqaLogo";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function Footer({ identity, psb, onOpenAdmin }) {
  const waUrl = buildWhatsAppUrl(
    identity?.whatsappNumber,
    identity?.whatsappDefaultMessage
  );

  return (
    <footer className="bg-[#041E17] text-emerald-100/85 border-t border-amber-500/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Kolom 1: Identitas */}
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-black/50 p-1.5 ring-1 ring-amber-400/30">
                <BqaLogo
                  logoUrl={identity?.logoUrl}
                  alt={identity?.name}
                  className="h-12 w-12 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-amber-400">
                  {identity?.name || "Pondok BQA Pucung"}
                </h3>
                <p className="text-xs text-emerald-200/70">
                  Mencetak Generasi Qur'ani & Mandiri
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/75">
              {identity?.subTagline}
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Menu Utama
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#profil" className="hover:text-amber-300 transition">
                  Profil Pondok
                </a>
              </li>
              <li>
                <a href="#program" className="hover:text-amber-300 transition">
                  Program Unggulan
                </a>
              </li>
              <li>
                <a href="#psb" className="hover:text-amber-300 transition">
                  Informasi Pendaftaran (PSB)
                </a>
              </li>
              <li>
                <a href="#berita" className="hover:text-amber-300 transition">
                  Berita & Pengumuman
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-amber-300 transition">
                  Galeri Kegiatan
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Kontak & Pendaftaran */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Kontak & Layanan PSB
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{identity?.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-300 underline decoration-amber-400/40"
                >
                  WhatsApp Admin (+{identity?.whatsappNumber})
                </a>
              </li>
            </ul>

            {psb?.googleFormUrl && (
              <a
                href={psb.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-[#041E17] transition hover:bg-amber-300"
              >
                Formulir Pendaftaran Online
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-emerald-800/70 pt-6 text-xs text-emerald-200/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {identity?.name || "Pondok BQA Pucung"}. Seluruh hak cipta dilindungi.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-700/70 bg-emerald-950/60 px-3 py-1.5 text-emerald-200/80 transition hover:border-amber-400/50 hover:text-amber-300"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin CMS
          </button>
        </div>
      </div>
    </footer>
  );
}