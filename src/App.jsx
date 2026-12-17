import React, { useState, useEffect, useCallback } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";
import { INITIAL_SITE_DATA } from "./constants/initialData";
import {
  ALLOWED_ADMIN_EMAILS,
  FIRESTORE_DOC_PATH,
  LOCAL_STORAGE_KEY,
} from "./constants/adminConfig";

import Preloader from "./components/public/Preloader";
import HeroSection from "./components/public/HeroSection";
import ProfileSection from "./components/public/ProfileSection";
import ProgramsSection from "./components/public/ProgramsSection";
import PsbSection from "./components/public/PsbSection";
import NewsSection from "./components/public/NewsSection";
import GallerySection from "./components/public/GallerySection";
import GalleryArchivePage from "./components/public/GalleryArchivePage";
import ContactSection from "./components/public/ContactSection";
import DetailModals from "./components/public/DetailModals";
import ExtracurricularSection from "./components/public/ExtracurricularSection";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import FloatingActions from "./components/common/FloatingActions";
import ToastBanner from "./components/common/ToastBanner";

import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";

function isGalleryPath() {
  const path = window.location.pathname || "";
  const hash = window.location.hash || "";
  return (
    path === "/galeri" ||
    path.endsWith("/galeri") ||
    hash.includes("/galeri")
  );
}

function isAdminPath() {
  const path = window.location.pathname || "";
  const hash = window.location.hash || "";
  return (
    path.includes("/admin-bqa") ||
    path.includes("/admin") ||
    hash.includes("/admin-bqa") ||
    hash.includes("/admin")
  );
}

function withTimeout(promise, ms = 8000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              "Koneksi ke Firestore habis waktu (8 detik). Pastikan Cloud Firestore sudah dibuat & Rules sudah dipublish di Firebase Console."
            )
          ),
        ms
      )
    ),
  ]);
}

export default function App() {
  const [siteData, setSiteData] = useState(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        return { ...INITIAL_SITE_DATA, ...JSON.parse(cached) };
      }
    } catch {
      // Abaikan error cache lokal
    }
    return INITIAL_SITE_DATA;
  });

  const [isGalleryRoute, setIsGalleryRoute] = useState(isGalleryPath);
  const [isAdminRoute, setIsAdminRoute] = useState(isAdminPath);
  const [showPreloader, setShowPreloader] = useState(() => {
    return !sessionStorage.getItem("bqa_pucung_loaded");
  });

  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [saving, setSaving] = useState(false);

  const [selectedNews, setSelectedNews] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onRouteChange = () => {
      setIsAdminRoute(isAdminPath());
      setIsGalleryRoute(isGalleryPath());
    };
    window.addEventListener("popstate", onRouteChange);
    window.addEventListener("hashchange", onRouteChange);
    return () => {
      window.removeEventListener("popstate", onRouteChange);
      window.removeEventListener("hashchange", onRouteChange);
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setAuthReady(true);
        return;
      }
      const email = (currentUser.email || "").toLowerCase();
      const allowed = ALLOWED_ADMIN_EMAILS.map((e) => e.toLowerCase());
      setUser(allowed.includes(email) ? currentUser : null);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const ref = doc(
          db,
          FIRESTORE_DOC_PATH.collection,
          FIRESTORE_DOC_PATH.docId
        );
        const snap = await withTimeout(getDoc(ref), 6000);
        if (active && snap.exists()) {
          const remoteData = snap.data();
          const merged = {
            ...INITIAL_SITE_DATA,
            ...remoteData,
            identity: {
              ...INITIAL_SITE_DATA.identity,
              ...(remoteData.identity || {}),
            },
            profile: {
              ...INITIAL_SITE_DATA.profile,
              ...(remoteData.profile || {}),
            },
            psb: {
              ...INITIAL_SITE_DATA.psb,
              ...(remoteData.psb || {}),
            },
          };
          setSiteData(merged);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(merged));
        }
      } catch {
        // Tetap gunakan data cache/awal jika Firestore belum siap
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const scrollToSectionNow = (cleanId) => {
    if (!cleanId || cleanId === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(cleanId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navigateToSection = (sectionId) => {
    const cleanId = (sectionId || "").replace(/^#/, "");
    const nextUrl = cleanId && cleanId !== "beranda" ? `/#${cleanId}` : "/";

    if (isAdminRoute || isGalleryRoute) {
      window.history.pushState({}, "", nextUrl);
      setIsAdminRoute(false);
      setIsGalleryRoute(false);
      setTimeout(() => scrollToSectionNow(cleanId), 80);
    } else {
      window.history.replaceState({}, "", nextUrl);
      scrollToSectionNow(cleanId);
    }
  };

  const openGalleryPage = () => {
    window.history.pushState({}, "", "/galeri");
    setIsGalleryRoute(true);
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToHomeFromGallery = () => {
    window.history.pushState({}, "", "/");
    setIsGalleryRoute(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openAdmin = () => {
    window.history.pushState({}, "", "/admin-bqa");
    setIsAdminRoute(true);
    setIsGalleryRoute(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToPublic = () => {
    window.history.pushState({}, "", "/");
    setIsAdminRoute(false);
    setIsGalleryRoute(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveToCloud = async () => {
    try {
      setSaving(true);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(siteData));

      const ref = doc(
        db,
        FIRESTORE_DOC_PATH.collection,
        FIRESTORE_DOC_PATH.docId
      );
      await withTimeout(
        setDoc(
          ref,
          {
            ...siteData,
            updatedAt: serverTimestamp(),
            updatedBy: user?.email || "admin",
          },
          { merge: true }
        ),
        8000
      );
      notify("success", "Perubahan berhasil disimpan ke Cloud Firestore!");
    } catch (err) {
      notify(
        "error",
        err.message ||
          "Tersimpan di browser lokal, tetapi gagal sinkron ke Firestore."
      );
    } finally {
      setSaving(false);
    }
  };

  if (isAdminRoute) {
    if (!authReady) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#041E17] text-sm font-semibold text-amber-300">
          Memeriksa sesi admin...
        </div>
      );
    }
    return (
      <>
        <ToastBanner toast={toast} onClose={() => setToast(null)} />
        {user ? (
          <AdminDashboard
            user={user}
            siteData={siteData}
            setSiteData={setSiteData}
            onSaveToCloud={handleSaveToCloud}
            saving={saving}
            onBackToSite={backToPublic}
            onNotify={notify}
          />
        ) : (
          <AdminLogin
            logoUrl={siteData?.identity?.logoUrl}
            onBackToSite={backToPublic}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 animate-fade-in">
      <ToastBanner toast={toast} onClose={() => setToast(null)} />

      {showPreloader && (
        <Preloader
          identity={siteData.identity}
          onFinish={() => {
            sessionStorage.setItem("bqa_pucung_loaded", "1");
            setShowPreloader(false);
          }}
        />
      )}

      <Navbar
        identity={siteData.identity}
        psb={siteData.psb}
        isAdminLoggedIn={Boolean(user)}
        onOpenAdmin={openAdmin}
        onNavigateSection={navigateToSection}
        onOpenGalleryPage={openGalleryPage}
      />

      {isGalleryRoute ? (
        <main>
          <GalleryArchivePage
            gallery={siteData.gallery}
            identity={siteData.identity}
            onSelectPhoto={setSelectedPhoto}
            onBackHome={backToHomeFromGallery}
          />
        </main>
      ) : (
        <main>
          <HeroSection
            identity={siteData.identity}
            psb={siteData.psb}
            slides={siteData.heroSlides}
          />
          <ProfileSection profile={siteData.profile} />
          <ProgramsSection programs={siteData.programs} />
          <ExtracurricularSection items={siteData.extracurriculars} />
          <PsbSection psb={siteData.psb} identity={siteData.identity} />
          <NewsSection news={siteData.news} onSelectNews={setSelectedNews} />
          <GallerySection
            gallery={siteData.gallery}
            onSelectPhoto={setSelectedPhoto}
            onOpenGalleryPage={openGalleryPage}
          />
          <ContactSection identity={siteData.identity} psb={siteData.psb} />
        </main>
      )}

      <Footer
        identity={siteData.identity}
        psb={siteData.psb}
        onOpenAdmin={openAdmin}
      />

      <FloatingActions
        whatsappNumber={siteData.identity?.whatsappNumber}
        defaultMessage={siteData.identity?.whatsappDefaultMessage}
        isAdminLoggedIn={Boolean(user)}
        onOpenAdmin={openAdmin}
      />

      <DetailModals
        selectedNews={selectedNews}
        onCloseNews={() => setSelectedNews(null)}
        selectedPhoto={selectedPhoto}
        onClosePhoto={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
