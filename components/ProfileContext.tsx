"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ProfileData, profileDataEn, profileDataTr } from "@/data/profile";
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

export function ProfileProvider({ children, initialProfile }: ProfileProviderProps) {
  const { language } = useLanguage();
  const [profile, setProfile] = useState<ProfileData>(
    initialProfile || (language === "tr" ? profileDataTr : profileDataEn)
  );

  useEffect(() => {
    const saved = localStorage.getItem("custom_profile");
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
        return;
      } catch (err) {
        console.error("Failed to parse custom profile data", err);
      }
    }
    if (language === "tr") {
      // shortcut: Turkish copy is static in data/profile.ts, so admin edits only change English; move it into the DB if TR needs editing from /admin.
      setProfile(initialProfile
        ? { ...profileDataTr, email: initialProfile.email, socials: initialProfile.socials, cvUrl: initialProfile.cvUrl, profileImage: initialProfile.profileImage, themeColor: initialProfile.themeColor }
        : profileDataTr);
    } else {
      setProfile(initialProfile || profileDataEn);
    }
  }, [language, initialProfile]);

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

