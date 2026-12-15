import React, { useState } from "react";
import { signOut } from "firebase/auth";
import {
  Save,
  LogOut,
  Eye,
  Building2,
  BookOpen,
  ClipboardList,
  Newspaper,
  Images,
} from "lucide-react";
import { auth } from "../../firebase";
import BqaLogo from "../common/BqaLogo";
import ProfileTab from "./tabs/ProfileTab";
import ProgramsTab from "./tabs/ProgramsTab";
import PsbTab from "./tabs/PsbTab";
import NewsTab from "./tabs/NewsTab";
import GalleryTab from "./tabs/GalleryTab";

const TABS = [
  { id: "profile", label: "Profil & WA", icon: Building2 },
  { id: "programs", label: "Program", icon: BookOpen },
  { id: "psb", label: "Info PSB", icon: ClipboardList },
  { id: "news", label: "Berita", icon: Newspaper },
  { id: "gallery", label: "Galeri", icon: Images },
];

export default function AdminDashboard({
  user,
  siteData,
  setSiteData,
  onSaveToCloud,
  saving,
  onBackToSite,
  onNotify,
}) {
  const [activeTab, setActiveTab] = useState("profile");

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Topbar Admin */}
      <header className="sticky top-0 z-30 border-b border-amber-500/20 bg-[#062C22] text-white shadow">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-black/50 p-1 ring-1 ring-amber-400/30">
              <BqaLogo
                logoUrl={siteData?.identity?.logoUrl}
                className="h-9 w-9 object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-amber-400">
                Dashboard CMS — {siteData?.identity?.name || "Pondok BQA Pucung"}
              </p>
              <p className="text-[11px] text-emerald-200/75">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-900/50 px-3 py-2 text-xs font-semibold text-emerald-100 hover:bg-emerald-800"
            >
              <Eye className="h-3.5 w-3.5" />
              Lihat Website
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={onSaveToCloud}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-[#041E17] hover:bg-amber-300 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg border border-red-400/30 bg-red-950/60 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-red-900/70"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Konten Utama CMS */}
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar Tab */}
        <aside className="lg:col-span-3">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#062C22] text-amber-300 shadow-sm"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Area Form Tab */}
        <main className="lg:col-span-9">
          {activeTab === "profile" && (
            <ProfileTab
              data={siteData}
              onChange={setSiteData}
              onNotify={onNotify}
            />
          )}
          {activeTab === "programs" && (
            <ProgramsTab
              data={siteData}
              onChange={setSiteData}
              onNotify={onNotify}
            />
          )}
          {activeTab === "psb" && (
            <PsbTab data={siteData} onChange={setSiteData} />
          )}
          {activeTab === "news" && (
            <NewsTab
              data={siteData}
              onChange={setSiteData}
              onNotify={onNotify}
            />
          )}
          {activeTab === "gallery" && (
            <GalleryTab
              data={siteData}
              onChange={setSiteData}
              onNotify={onNotify}
            />
          )}
        </main>
      </div>
    </div>
  );
}