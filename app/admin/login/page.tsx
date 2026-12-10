"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/LanguageContext";

// Where to go after login: only same-site paths, never "//host" or "/\\host" (open redirect).
function nextPath(): string | null {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : null;
}

// /admin/learn/ is a route handler, not a page, so it needs a full navigation
function goNext(router: ReturnType<typeof useRouter>) {
  const next = nextPath();
  if (next) window.location.assign(next);
  else router.push("/admin");
}

const COPY = {
  en: {
    back: "Back to site",
    title: "Sign in",
    subtitle: "Manage your portfolio and blog.",
    username: "Username",
    password: "Password",
    show: "Show",
    hide: "Hide",
    submit: "Sign in",
    submitting: "Signing in...",
    invalid: "Wrong username or password.",
    tooMany: "Too many attempts. Try again in 15 minutes.",
    unavailable: "Could not sign in. Try again shortly.",
  },
  tr: {
    back: "Siteye dön",
    title: "Giriş yap",
    subtitle: "Portfolyonu ve blogunu yönet.",
    username: "Kullanıcı adı",
    password: "Şifre",
    show: "Göster",
    hide: "Gizle",
    submit: "Giriş yap",
    submitting: "Giriş yapılıyor...",
    invalid: "Kullanıcı adı veya şifre hatalı.",
    tooMany: "Çok fazla deneme yapıldı. 15 dakika sonra tekrar dene.",
    unavailable: "Giriş yapılamadı. Biraz sonra tekrar dene.",
  },
};

const inputClass =
  "w-full rounded-md border border-border-color bg-bg-primary px-4 py-3 text-base text-text-primary focus:outline-none focus-visible:border-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary";

export default function AdminLoginPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const t = COPY[language];

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<"invalid" | "tooMany" | "unavailable" | null>(null);

  useEffect(() => {
    // If token exists, verify with server before skipping login
    const token = localStorage.getItem("admin_token");
    if (token) {
      fetch("/api/auth", {
        headers: { Authorization: token },
      })
        .then((res) => {
          if (res.ok) {
            localStorage.setItem("admin_session", "true");
            goNext(router);
          } else {
            localStorage.removeItem("admin_session");
            localStorage.removeItem("admin_token");
          }
        })
        .catch(() => {
          localStorage.removeItem("admin_session");
        });
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: String(form.get("username")).trim(), password: form.get("password") }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("admin_session", "true");
        localStorage.setItem("admin_token", data.token);
        goNext(router);
        return;
      }
      setError(res.status === 401 ? "invalid" : res.status === 429 ? "tooMany" : "unavailable");
    } catch {
      setError("unavailable");
    }
    setSubmitting(false);
  };

  return (
    <main className="min-h-svh flex flex-col items-center justify-center px-6 py-20 relative">
      <Link
        href="/"
        className="absolute top-8 left-6 md:left-8 inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary"
      >
        <ArrowLeft size={16} aria-hidden />
        {t.back}
      </Link>

      <div className="w-full max-w-sm">
        <h1 className="font-display text-[44px] leading-tight text-text-primary">{t.title}</h1>
        <p className="mt-2 text-[17px] text-text-secondary">{t.subtitle}</p>

        <form method="post" onSubmit={handleSubmit} className="mt-10 border-t border-border-color pt-8 space-y-5">
          <div>
            <label htmlFor="username" className="mb-2 block text-sm text-text-secondary">{t.username}</label>
            <input id="username" name="username" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} required autoFocus className={inputClass} />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between text-sm">
              <label htmlFor="password" className="text-text-secondary">{t.password}</label>
              <button type="button" onClick={() => setShowPassword((v) => !v)} aria-controls="password" className="text-accent-primary hover:underline underline-offset-4 cursor-pointer">
                {showPassword ? t.hide : t.show}
              </button>
            </div>
            <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required className={inputClass} />
          </div>

          <p role="alert" className="text-sm text-red-600 dark:text-red-400 empty:hidden">{error && t[error]}</p>

          <Button type="submit" size="lg" disabled={submitting} className="w-full">
            {submitting ? t.submitting : t.submit}
          </Button>
        </form>
      </div>
    </main>
  );
}
