"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";

type Screenshot = { file: string; width: number; height: number; tr: string; en: string };
type Visual = { icon: string; screens: Screenshot[] };

const visuals: Record<string, Visual> = {
  Gurme: {
    icon: "gurme-icon.png",
    screens: [
      { file: "gurme.jpg", width: 1440, height: 960, tr: "Tanıtım sayfası", en: "Project website" },
    ],
  },
  "The Office": {
    icon: "the-office-icon.webp",
    screens: [
      { file: "the-office-cover.webp", width: 2504, height: 1848, tr: "Altı ajan ve alt görevleriyle voxel ofis", en: "Six agents and their subtasks in the voxel office" },
      { file: "the-office-detail-01.webp", width: 3248, height: 1848, tr: "Gece görünümünde oturum özeti ve alt ajan", en: "Session summary and subagent at night" },
      { file: "the-office-detail-02.webp", width: 3248, height: 1848, tr: "Gün batımında derleme onayı bekleyen görev", en: "Build approval request at sunset" },
    ],
  },
  "iPad LED": {
    icon: "ipad-led-icon.webp",
    screens: [
      { file: "ipad-led-cover.png", width: 1632, height: 1224, tr: "Akşam: biten işlerle yükselmiş şehir ve şarkının ışıkları", en: "Evening: the city built by the day's work, under the song's lights" },
      { file: "ipad-led-day.png", width: 2060, height: 765, tr: "Aynı gün sabah ve akşam (örnek veriyle)", en: "The same day in the morning and the evening (sample data)" },
      { file: "ipad-led-boxes.webp", width: 2048, height: 1536, tr: "İkinci görünüm: LED kutular", en: "The other view: LED boxes" },
    ],
  },
  "Todo Pay": {
    icon: "todo-icon.png",
    screens: [
      { file: "todo-pay-cover.webp", width: 2880, height: 1800, tr: "Yaklaşan kart ödemesi ve ay sonu bütçesi", en: "Next card payment and monthly budget" },
      { file: "todo-pay-detail-01.webp", width: 2880, height: 1800, tr: "Gönderilmiş ve bekleyen ödeme hatırlatıcıları", en: "Sent and scheduled payment reminders" },
      { file: "todo-pay-detail-02.webp", width: 2880, height: 1800, tr: "Ekstre analizi ve kategorilere ayrılmış işlemler", en: "Statement analysis and categorized transactions" },
      { file: "todo-pay-detail-03.webp", width: 2880, height: 1800, tr: "Ödenen ve bekleyen kalemlerle aylık plan", en: "Monthly plan with paid and pending items" },
    ],
  },
  "Varlık": {
    icon: "varlik-icon.png",
    screens: [
      { file: "varlik-cover.webp", width: 2880, height: 1800, tr: "Yıllık değer grafiği ve dört varlık sınıfının dağılımı", en: "Annual portfolio performance and allocation across four asset classes" },
      { file: "varlik-detail-01.webp", width: 2880, height: 1800, tr: "Aylık performans ve maliyet karşılaştırması", en: "Monthly performance and cost comparison" },
      { file: "varlik-detail-02.webp", width: 2880, height: 1800, tr: "Uzun vadeli portföyün maliyeti ve getirisi", en: "Cost and returns of the long-term portfolio" },
    ],
  },
  "DisplayDeck": {
    icon: "displaydeck-icon.webp",
    screens: [
      { file: "displaydeck-cover.webp", width: 600, height: 552, tr: "Parlaklık, kontrast ve giriş seçimi", en: "Brightness, contrast and input selection" },
      { file: "displaydeck-detail-01.webp", width: 600, height: 400, tr: "Üç ekranın masaüstü yerleşimi", en: "Desktop arrangement across three displays" },
      { file: "displaydeck-detail-02.webp", width: 600, height: 552, tr: "Açık temada monitör ve çözünürlük seçimi", en: "Monitor and resolution selection in light mode" },
      { file: "displaydeck-detail-03.webp", width: 760, height: 652, tr: "Monitör girişlerini düzenleme", en: "Monitor input configuration" },
    ],
  },
  "Spine": {
    icon: "spine.png",
    screens: [
      { file: "spine-cover.webp", width: 560, height: 936, tr: "Dengeli duruş ve eşik göstergesi", en: "Good posture and deviation threshold" },
      { file: "spine-detail-01.webp", width: 560, height: 936, tr: "Eşik aşıldığında duruş uyarısı", en: "Posture alert after crossing the threshold" },
      { file: "spine-detail-02.webp", width: 560, height: 936, tr: "Bekleme süresinde yönlendirme ve sesli uyarı ayarları", en: "Directional guidance during the grace period and voice settings" },
    ],
  },
  "FocusBlocker": {
    icon: "focus.png",
    screens: [
      { file: "focusblocker-cover.webp", width: 800, height: 840, tr: "Sosyal medya odak oturumunda kalan süre", en: "Time remaining in a social media focus session" },
      { file: "focusblocker-detail-01.webp", width: 800, height: 1120, tr: "Site ve uygulama engelleme listeleri", en: "Website and application block lists" },
      { file: "focusblocker-detail-02.webp", width: 800, height: 1078, tr: "Odak modları, süre seçimi ve etkinlik geçmişi", en: "Focus modes, duration and activity history" },
    ],
  },
  "LinguaFill": {
    icon: "lingua-icon.png",
    screens: [
      { file: "linguafill-cover.webp", width: 2880, height: 1800, tr: "Türkçe verilerle otomatik doldurulan dokuz alan", en: "Nine fields automatically filled with Turkish data" },
      { file: "linguafill-detail-01.webp", width: 2880, height: 1800, tr: "İngilizce örnek verilerle form doldurma", en: "Form filling with English sample data" },
      { file: "linguafill-detail-02.webp", width: 2880, height: 1800, tr: "Almanca örnek verilerle form doldurma", en: "Form filling with German sample data" },
    ],
  },
};

export function ProjectIcon({ name, number }: { name: string; number: number }) {
  const icon = visuals[name]?.icon;
  if (!icon) return <span className="font-mono text-xs text-text-tertiary">{String(number).padStart(2, "0")}</span>;
  return <Image alt="" src={`/projects/${icon}`} width={48} height={48}
    className={`w-full rounded-[22%] ${name === "DisplayDeck" ? "dark:invert" : ""}`} />;
}

export function ProjectPreview({ name, tr }: { name: string; tr: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<React.Touch | null>(null);
  const [index, setIndex] = useState(0);
  const screens = visuals[name]?.screens;
  if (!screens) return null;

  const cover = screens[0];
  const current = screens[index];
  const language = tr ? "tr" : "en";
  const multiple = screens.length > 1;
  const maxWidth = Math.min(1440, Math.max(...screens.map(s => s.width)));
  const aspectRatio = Math.min(...screens.map(s => s.width / s.height));
  const move = (step: number) => setIndex(i => (i + step + screens.length) % screens.length);
  const control = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-bg-tertiary hover:text-accent-primary";

  return (
    <>
      <button type="button" className="group/preview mx-auto block w-full min-w-0 cursor-zoom-in text-left"
        style={{ maxWidth: Math.max(cover.width / 2, 288) }} aria-haspopup="dialog"
        aria-label={`${tr ? "Büyüt" : "Enlarge"} · ${name} · ${cover[language]}`} onClick={() => dialog.current?.showModal()}>
        <Image src={`/projects/${cover.file}`} alt="" width={cover.width} height={cover.height}
          sizes={cover.width < 1000 ? "(min-width: 480px) 400px, 90vw" : "(min-width: 1024px) 760px, 94vw"}
          className="w-full rounded-xl border border-border-color transition-colors group-hover/preview:border-accent-primary" />
        <span className="mt-3 flex items-center justify-between gap-4 text-sm text-text-secondary group-hover/preview:text-accent-primary">
          {cover[language]}
          <span className="flex shrink-0 items-center gap-2">
            {multiple && (tr ? `${screens.length} görsel` : `${screens.length} images`)}
            <Expand size={15} aria-hidden />
          </span>
        </span>
      </button>
      <dialog ref={dialog} aria-label={name} onClose={() => setIndex(0)}
        className="project-gallery m-auto w-fit max-w-[96vw] rounded-xl bg-bg-primary text-text-primary backdrop:bg-black/75"
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        <div className="flex items-center justify-between px-3 py-1 pl-5">
          <span className="font-display text-xl">{name}</span>
          <button type="button" aria-label={tr ? "Kapat" : "Close"} className={control}
            onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <div className="grid max-h-[calc(94dvh-9rem)] place-items-center bg-bg-secondary"
          style={{ width: `min(96vw, ${maxWidth}px)`, aspectRatio }}
          onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchEnd={event => {
            if (!touch.current) return;
            const dx = event.changedTouches[0].clientX - touch.current.clientX;
            const dy = event.changedTouches[0].clientY - touch.current.clientY;
            touch.current = null;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}>
          <Image key={current.file} src={`/projects/${current.file}`} alt={current[language]}
            width={current.width} height={current.height} unoptimized
            className="animate-fade-in h-full min-h-0 w-full object-contain" />
        </div>
        <div className="flex items-center justify-between gap-2 px-2 py-2 text-sm">
          {multiple && <button type="button" className={control} aria-label={tr ? "Önceki görsel" : "Previous image"}
            onClick={() => move(-1)}><ChevronLeft size={21} /></button>}
          <span aria-live="polite" aria-atomic="true" className="flex-1 text-center">
            {multiple && <span className="mr-2 font-mono text-xs text-text-tertiary">{index + 1} / {screens.length}</span>}
            {current[language]}
          </span>
          {multiple && <button type="button" className={control} aria-label={tr ? "Sonraki görsel" : "Next image"}
            onClick={() => move(1)}><ChevronRight size={21} /></button>}
        </div>
      </dialog>
    </>
  );
}
