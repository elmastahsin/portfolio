"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ProfileData, profileDataEn, profileDataTr, resolveProfile } from "@/data/profile";
import { useLanguage } from "@/components/LanguageContext";

interface ProfileContextType {
  profile: ProfileData;
  updateProfile: (newProfile: ProfileData) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: React.ReactNode;
  initialProfile: ProfileData;
}

function subscribeToProfile(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

export function ProfileProvider({ children, initialProfile }: ProfileProviderProps) {
  const { language } = useLanguage();
  const [edited, setProfile] = useState<ProfileData | null>(null);
  const saved = useSyncExternalStore(
    subscribeToProfile,
    () => localStorage.getItem("custom_profile"),
    () => null
  );
  const profile = useMemo(() => {
    let base = edited ?? initialProfile ?? profileDataEn;
    if (!edited && saved) {
      try {
        base = resolveProfile(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse custom profile data", err);
      }
    }
    if (language === "en") return base;
    // Only language-independent fields are shared with the Turkish copy.
    const { email, socials, cvUrl, profileImage, themeColor } = base;
    return { ...profileDataTr, email, socials, cvUrl, profileImage, themeColor };
  }, [edited, initialProfile, language, saved]);

  useEffect(() => {
    if (!profile) return;
    const html = document.documentElement;
    
    // Remove existing theme classes
    const classesToRemove: string[] = [];
    html.classList.forEach((c) => {
      if (c.startsWith("theme-")) {
        classesToRemove.push(c);
      }
    });
    classesToRemove.forEach((c) => html.classList.remove(c));

    // Add selected theme class
    if (profile.themeColor && profile.themeColor !== "emerald") {
      html.classList.add(`theme-${profile.themeColor}`);
    }
  }, [profile]);

  const updateProfile = async (newProfile: ProfileData) => {
    setProfile(newProfile);
    localStorage.setItem("custom_profile", JSON.stringify(newProfile));

    try {
      const token = localStorage.getItem("admin_token") || "";
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        },
        body: JSON.stringify(newProfile)
      });
      if (!res.ok) {
        console.error("Failed to save profile to database", await res.text());
      }
    } catch (err) {
      console.error("Error saving profile to database", err);
    }
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error("useProfile must be used within a ProfileProvider");
  }
  return context;
}

