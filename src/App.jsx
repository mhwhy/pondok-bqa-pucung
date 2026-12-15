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
import ContactSection from "./components/public/ContactSection";
import DetailModals from "./components/public/DetailModals";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import FloatingActions from "./components/common/FloatingActions";
import ToastBanner from "./components/common/ToastBanner";

import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";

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

  const [showPreloader, setShowPreloader] = useState(() => {
    return !sessionStorage.getItem("bqa_pucung_loaded");
  });

  const [isAdminRoute, setIsAdminRoute] = useState(isAdminPath);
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
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Pantau rute admin (/admin-bqa atau #/admin-bqa)
  useEffect(() => {
    const onRouteChange = () => setIsAdminRoute(isAdminPath());
    window.addEventListener("popstate", onRouteChange);
    window.addEventListener("hashchange", onRouteChange);
    return () => {
      window.removeEventListener("popstate", onRouteChange);
      window.removeEventListener("hashchange", onRouteChange);
    };
  }, []);

  // Pantau status login Firebase Auth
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

  // Ambil data utama dari Cloud Firestore
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const ref = doc(
          db,
          FIRESTORE_DOC_PATH.collection,
          FIRESTORE_DOC_PATH.docId
        );
        const snap = await getDoc(ref);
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
        // Jika offline atau Firestore belum diisi, pakai state/cache yang ada
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const openAdmin = () => {
    window.history.pushState({}, "", "/admin-bqa");
    setIsAdminRoute(true);
  };

  const backToPublic = () => {
    window.history.pushState({}, "", "/");
    setIsAdminRoute(false);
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
      await setDoc(
        ref,
        {
          ...siteData,
          updatedAt: serverTimestamp(),
          updatedBy: user?.email || "admin",
        },
        { merge: true }
      );
      notify("success", "Perubahan berhasil disimpan ke Firestore.");
    } catch (err) {
      notify(
        "error",
        err.message || "Gagal menyimpan ke Firestore. Periksa aturan & login admin."
      );
    } finally {
      setSaving(false);
    }
  };

  if (isAdminRoute && authReady) {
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
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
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

      <Navbar identity={siteData.identity} psb={siteData.psb} />

      <main>
        <HeroSection identity={siteData.identity} psb={siteData.psb} />
        <ProfileSection profile={siteData.profile} />
        <ProgramsSection programs={siteData.programs} />
        <PsbSection psb={siteData.psb} identity={siteData.identity} />
        <NewsSection news={siteData.news} onSelectNews={setSelectedNews} />
        <GallerySection
          gallery={siteData.gallery}
          onSelectPhoto={setSelectedPhoto}
        />
        <ContactSection identity={siteData.identity} psb={siteData.psb} />
      </main>

      <Footer
        identity={siteData.identity}
        psb={siteData.psb}
        onOpenAdmin={openAdmin}
      />

      <FloatingActions
        whatsappNumber={siteData.identity?.whatsappNumber}
        defaultMessage={siteData.identity?.whatsappDefaultMessage}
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