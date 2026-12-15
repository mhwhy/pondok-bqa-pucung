import React, { useEffect, useState } from "react";
import BqaLogo from "../common/BqaLogo";

export default function Preloader({ identity, onFinish }) {
  const [progress, setProgress] = useState(15);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(55), 140);
    const t2 = setTimeout(() => setProgress(90), 320);
    const t3 = setTimeout(() => {
      setProgress(100);
      setFading(true);
    }, 480);
    const t4 = setTimeout(() => {
      onFinish?.();
    }, 720);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#041E17] px-6 text-center transition-all duration-300 ${
        fading ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      <div className="rounded-2xl bg-black/50 p-3 ring-1 ring-amber-400/40 shadow-2xl">
        <BqaLogo
          logoUrl={identity?.logoUrl}
          alt={identity?.name}
          className="h-24 w-24 object-contain"
        />
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
        Assalamu'alaikum
      </p>
      <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
        {identity?.name || "Pondok BQA Pucung"}
      </h1>

      <div className="mt-6 h-1.5 w-52 overflow-hidden rounded-full bg-emerald-950 ring-1 ring-emerald-700/50">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="mt-2 text-[11px] font-medium text-emerald-200/70">
        Memuat halaman... {progress}%
      </span>
    </div>
  );
}