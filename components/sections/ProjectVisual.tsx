"use client";

import Image from "next/image";
import { Box, Expand, MonitorCog, X } from "lucide-react";
import { useRef } from "react";

type Visual = { icon: string; screen?: string; tr?: string; en?: string };
const visuals: Record<string, Visual> = {
  Gurme: { icon: "gurme-icon.png", screen: "gurme.jpg", tr: "Tanıtım sayfası", en: "Project website" },
  "Todo Pay": { icon: "todo-icon.png", screen: "todo.jpg", tr: "Giriş ekranı", en: "Sign-in screen" },
  Varlık: { icon: "varlik-icon.png", screen: "varlik.jpg", tr: "Giriş ekranı", en: "Sign-in screen" },
  Spine: { icon: "spine.png" },
  FocusBlocker: { icon: "focus.png" },
  LinguaFill: { icon: "lingua-icon.png", screen: "lingua.png", tr: "Form doldurma", en: "Form filling" },
};

export function ProjectIcon({ name, number }: { name: string; number: number }) {
  const icon = visuals[name]?.icon;
  if (icon) return <Image alt="" src={`/projects/${icon}`} width={48} height={48} className="w-full rounded-[22%]" />;
  if (name === "The Office") return <Box className="size-full p-1 text-accent-primary" aria-hidden />;
  if (name === "DisplayDeck") return <MonitorCog className="size-full p-1 text-accent-primary" aria-hidden />;
  return <span className="font-mono text-xs text-text-tertiary">{String(number).padStart(2, "0")}</span>;
}

export function ProjectPreview({ name, tr }: { name: string; tr: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const visual = visuals[name];
  if (!visual?.screen) return null;
  const src = `/projects/${visual.screen}`;
  const label = `${name} · ${tr ? visual.tr : visual.en}`;
  return (
    <>
      <button type="button" className="group/preview cursor-zoom-in text-left" aria-haspopup="dialog"
        aria-label={`${tr ? "Büyüt" : "Enlarge"} · ${label}`} onClick={() => dialog.current?.showModal()}>
        <Image src={src} alt="" width={720} height={visual.screen === "lingua.png" ? 450 : 480}
          sizes="(min-width: 768px) 224px, 90vw"
          className="w-full rounded-lg border border-border-color group-hover/preview:border-accent-primary" />
        <span className="mt-2 flex items-center justify-between text-sm text-text-secondary group-hover/preview:text-accent-primary">
          {tr ? visual.tr : visual.en} <Expand size={15} aria-hidden />
        </span>
      </button>
      <dialog ref={dialog} aria-label={label} className="m-auto w-[min(96vw,1440px)] rounded-xl bg-bg-primary text-text-primary backdrop:bg-black/70">
        <div className="flex items-center justify-between px-4 py-1 text-sm">
          {label}
          <button type="button" aria-label={tr ? "Kapat" : "Close"} className="grid size-11 cursor-pointer place-items-center"
            onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <Image src={src} alt={label} width={1440} height={visual.screen === "lingua.png" ? 900 : 960}
          sizes="96vw" className="max-h-[80svh] w-full object-contain" />
      </dialog>
    </>
  );
}
