import React, { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { ArrowLeft, LogIn, ShieldAlert } from "lucide-react";
import { auth, googleProvider } from "../../firebase";
import { ALLOWED_ADMIN_EMAILS } from "../../constants/adminConfig";
import BqaLogo from "../common/BqaLogo";

export default function AdminLogin({ logoUrl, onBackToSite }) {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleGoogleLogin = async () => {
    setErrorMsg("");
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const email = (result.user?.email || "").toLowerCase();
      const allowed = ALLOWED_ADMIN_EMAILS.map((e) => e.toLowerCase());

      if (!allowed.includes(email)) {
        await signOut(auth);
        setErrorMsg(
          `Akun ${email} belum terdaftar sebagai admin Pondok BQA Pucung.`
        );
      }
    } catch (err) {
      setErrorMsg(err.message || "Gagal masuk dengan akun Google.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#041E17] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-amber-400/25 bg-[#062C22] p-7 text-white shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <div className="rounded-xl bg-black/50 p-2 ring-1 ring-amber-400/40">
            <BqaLogo logoUrl={logoUrl} className="h-16 w-16 object-contain" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-amber-400">
            Admin CMS Pondok BQA Pucung
          </h1>
          <p className="mt-1 text-xs text-emerald-100/75">
            Masuk menggunakan akun Google resmi pengurus yang diizinkan.
          </p>
        </div>

        {errorMsg && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/70 p-3.5 text-xs text-red-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={handleGoogleLogin}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-[#041E17] transition hover:bg-amber-300 disabled:opacity-50"
        >
          <LogIn className="h-4 w-4" />
          <span>{loading ? "Memverifikasi..." : "Masuk dengan Google"}</span>
        </button>

        <button
          type="button"
          onClick={onBackToSite}
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-700/70 px-4 py-2.5 text-xs font-semibold text-emerald-100/80 hover:bg-emerald-950/60"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Halaman Publik
        </button>
      </div>
    </div>
  );
}