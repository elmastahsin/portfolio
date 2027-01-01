"use client";

import type { ReactNode } from "react";
import { useLanguage } from "./LanguageContext";

/** Marks the page content with the visitor's language, which the server does not know. */
export default function HomeMain({ className, children }: { className: string; children: ReactNode }) {
  const { language } = useLanguage();
  return <main lang={language} className={className}>{children}</main>;
}
