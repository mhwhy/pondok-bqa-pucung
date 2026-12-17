import React, { useState, useEffect } from "react";
import { ArrowUp, MessageCircle, LayoutDashboard } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function FloatingActions({
  whatsappNumber,
  defaultMessage,
  isAdminLoggedIn,
  onOpenAdmin,
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(whatsappNumber, defaultMessage);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/40 bg-[#062C22] text-amber-300 shadow-lg transition hover:bg-[#041E17] hover:scale-105 animate-fade-in"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {isAdminLoggedIn && (
        <button
          type="button"
          onClick={onOpenAdmin}
          className="flex items-center gap-2 rounded-full border border-amber-300/60 bg-[#062C22] px-4 py-2.5 text-xs font-bold text-amber-300 shadow-xl transition hover:bg-[#041E17] hover:scale-105 animate-slide-in"
        >
          <LayoutDashboard className="h-4 w-4" />
          <span>Dashboard Admin</span>
        </button>
      )}

      {whatsappNumber && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-xl ring-2 ring-white/20 transition hover:bg-emerald-500 hover:scale-105"
        >
          <MessageCircle className="h-5 w-5 fill-white/15" />
          <span>Chat Admin PSB</span>
        </a>
      )}
    </div>
  );
}