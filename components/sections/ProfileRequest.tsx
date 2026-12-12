"use client";

import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { ProfileData } from "@/data/profile";

export default function ProfileRequest({ tr }: { tr: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const active = useRef<AbortController | null>(null);
  const [result, setResult] = useState<{ status: string; json: string } | null>(null);

  async function run() {
    setResult(null);
    dialog.current?.showModal();
    const controller = new AbortController();
    active.current = controller;
    const start = performance.now();
    try {
      const response = await fetch("/api/profile", {
        cache: "no-store",
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
      });
      if (!response.ok) throw new Error();
      const data: ProfileData = await response.json();
      if (controller.signal.aborted) return;
      const preview = {
        name: data.name,
        location: data.location,
        company: data.experience[0]?.company,
        focus: data.about.interests[0],
        projects: data.projects.map(({ title }) => title.split(" – ")[0]),
      };
      setResult({
        status: `${response.status} OK · ${Math.round(performance.now() - start)} ms`,
        json: JSON.stringify(preview, null, 2),
      });
    } catch {
      if (!controller.signal.aborted) {
        setResult({ status: tr ? "Yanıt alınamadı" : "Request failed", json: "" });
      }
    }
  }

  return (
    <>
      <button type="button" onClick={run} aria-haspopup="dialog"
        className="profile-request group flex w-full items-center gap-2 border-y border-border-color py-3 font-mono text-xs text-text-primary cursor-pointer">
        <span className="font-semibold text-accent-primary">GET</span> /api/profile
        <span className="ml-auto inline-flex items-center gap-1 text-accent-primary group-hover:underline underline-offset-4">
          <Play size={12} fill="currentColor" aria-hidden /> {tr ? "Çalıştır" : "Run"}
        </span>
      </button>
      <dialog ref={dialog} aria-labelledby="request-title" onClose={() => active.current?.abort()}
        className="m-auto w-[min(92vw,30rem)] rounded-xl border border-border-color bg-bg-primary p-5 text-text-primary shadow-xl backdrop:bg-black/40 backdrop:backdrop-blur-sm">
        <div className="flex items-center justify-between font-mono text-sm">
          <h2 id="request-title"><span className="text-accent-primary">GET</span> /api/profile</h2>
          <button type="button" aria-label={tr ? "Kapat" : "Close"} className="grid size-11 cursor-pointer place-items-center" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        <div role="status" className="border-t border-border-color pt-4 font-mono text-xs text-accent-primary">
          {result?.status ?? (tr ? "Bekleniyor…" : "Waiting…")}
        </div>
        {result?.json && (
          <>
            <pre dir="ltr" className="mt-4 whitespace-pre-wrap break-words font-mono text-[13px] leading-6">{result.json}</pre>
            <p className="mt-5 text-xs text-text-secondary">{tr ? "Yanıttan seçilen alanlar" : "Selected response fields"}</p>
          </>
        )}
        {result && !result.json && <button className="mt-4 cursor-pointer underline" onClick={run}>{tr ? "Tekrar dene" : "Retry"}</button>}
      </dialog>
    </>
  );
}
