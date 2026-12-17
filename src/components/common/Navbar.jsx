import React, { useState, useEffect } from "react";
import { Menu, X, ExternalLink, MessageCircle, LayoutDashboard } from "lucide-react";
import BqaLogo from "./BqaLogo";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

const NAV_ITEMS = [
  { label: "Beranda", href: "#beranda", sectionId: "beranda" },
  { label: "Profil", href: "#profil", sectionId: "profil" },
  { label: "Program", href: "#program", sectionId: "program" },
  { label: "Info PSB", href: "#psb", sectionId: "psb" },
  { label: "Berita", href: "#berita", sectionId: "berita" },
  { label: "Galeri", href: "#galeri", sectionId: "galeri" },
  { label: "Kontak", href: "#kontak", sectionId: "kontak" },
];

export default function Navbar({
  identity,
  psb,
  isAdminLoggedIn,
  onOpenAdmin,
  onNavigateSection,
  onOpenGalleryPage,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    identity?.whatsappNumber,
    identity?.whatsappDefaultMessage
  );

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);

    if (item.sectionId === "galeri" && typeof onOpenGalleryPage === "function") {
      onOpenGalleryPage();
      return;
    }

    if (typeof onNavigateSection === "function") {
      onNavigateSection(item.sectionId);
      return;
    }

    window.location.hash = item.href;
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#041E17]/95 shadow-lg backdrop-blur-md border-b border-amber-500/20"
          : "bg-[#062C22] border-b border-amber-500/15"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            if (typeof onNavigateSection === "function") {
              onNavigateSection("beranda");
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-3 group"
        >
          <div className="rounded-lg bg-black/40 p-1 ring-1 ring-amber-400/30 transition group-hover:ring-amber-400">
            <BqaLogo
              logoUrl={identity?.logoUrl}
              alt={identity?.name || "Pondok BQA Pucung"}
              className="h-11 w-11 object-contain"
            />
          </div>
          <div>
            <span className="block text-base font-bold tracking-wide text-amber-400 sm:text-lg">
              {identity?.name || "Pondok BQA Pucung"}
            </span>
            <span className="block text-[11px] text-emerald-200/80">
              Pendidikan Qur'ani & Karakter
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className="text-sm font-medium text-emerald-100/90 transition hover:text-amber-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {isAdminLoggedIn && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/60 bg-amber-400/15 px-3 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-400 hover:text-[#041E17] animate-fade-in"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard Admin
            </button>
          )}

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-900/50 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition hover:border-emerald-300 hover:bg-emerald-800"
          >
            <MessageCircle className="h-4 w-4 text-emerald-300" />
            Chat Admin
          </a>

          <a
            href={psb?.googleFormUrl || "#psb"}
            target={psb?.googleFormUrl ? "_blank" : undefined}
            rel={psb?.googleFormUrl ? "noopener noreferrer" : undefined}
            onClick={(e) => {
              if (!psb?.googleFormUrl && typeof onNavigateSection === "function") {
                e.preventDefault();
                onNavigateSection("psb");
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-[#041E17] shadow-sm transition hover:bg-amber-300"
          >
            Daftar PSB
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Buka menu navigasi"
          className="inline-flex items-center justify-center rounded-lg border border-amber-400/30 p-2 text-amber-300 lg:hidden hover:bg-emerald-900/60"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-amber-500/20 bg-[#041E17] px-4 pb-5 pt-3 lg:hidden animate-fade-in">
          <nav className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-emerald-100 hover:bg-emerald-900/60 hover:text-amber-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {isAdminLoggedIn && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin?.();
              }}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-400/60 bg-amber-400/15 px-3 py-2.5 text-xs font-bold text-amber-300"
            >
              <LayoutDashboard className="h-4 w-4" />
              Kembali ke Dashboard Admin
            </button>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-emerald-800/70 pt-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-900/60 px-3 py-2.5 text-xs font-semibold text-emerald-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              Chat Admin
            </a>
            <a
              href={psb?.googleFormUrl || "#psb"}
              target={psb?.googleFormUrl ? "_blank" : undefined}
              rel={psb?.googleFormUrl ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!psb?.googleFormUrl && typeof onNavigateSection === "function") {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigateSection("psb");
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3 py-2.5 text-xs font-bold text-[#041E17]"
            >
              Daftar PSB
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

