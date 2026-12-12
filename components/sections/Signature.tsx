"use client";

import { useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import { prefersReducedMotion } from "@/lib/spring";

const forms = [
  { en: "Trefoil", tr: "Yonca", turns: 2, waves: 3 },
  { en: "Orbit", tr: "Yörünge", turns: 1, waves: 2 },
  { en: "Cinquefoil", tr: "Beş yaprak", turns: 2, waves: 5 },
];

// Each ring is a cross-section of a tube following a torus knot.
// Project the radial and tangent-normal axes onto the drawing plane.
function rings(turns: number, waves: number) {
  return Array.from({ length: 144 }, (_, i) => {
    const t = i * Math.PI / 72;
    const a = turns * t - Math.PI / 2;
    const b = waves * t;
    const r = 103 + 39 * Math.cos(b);
    const z = 39 * Math.sin(b);
    const x = r * Math.cos(a);
    const y = r * Math.sin(a);
    const dx = -turns * y - waves * z * Math.cos(a);
    const dy = turns * x - waves * z * Math.sin(a);
    const dz = waves * 39 * Math.cos(b);
    const length = Math.hypot(dx, dy, dz);
    const horizontal = Math.hypot(dx, dy);
    const tilt = 0.52;
    const project = (v: number, w: number) => v * Math.cos(tilt) - w * Math.sin(tilt);
    const u = -dy / horizontal;
    const v = dx / horizontal;
    const matrix = [u, project(v, 0), -v * dz / length, project(u * dz / length, horizontal / length), x, project(y, z)];
    return {
      transform: `matrix(${matrix.map(n => n.toFixed(4)).join(" ")})`,
      opacity: (0.62 + (y * Math.sin(tilt) + z * Math.cos(tilt)) / 320).toFixed(2),
    };
  });
}

const drawings = forms.map(({ turns, waves }) => rings(turns, waves));

export default function Signature({ tr }: { tr: boolean }) {
  const [index, setIndex] = useState(0);
  const art = useRef<SVGSVGElement>(null);
  const title = forms[index][tr ? "tr" : "en"];
  return (
    <button type="button" className="signature"
      aria-label={tr ? `${title} · Şekli değiştir` : `${title} · Change shape`}
      onClick={() => setIndex(i => (i + 1) % forms.length)}
      onPointerMove={event => {
        if (!art.current || event.pointerType !== "mouse" || prefersReducedMotion()) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        art.current.style.transform = `perspective(600px) rotateX(${-y * 40}deg) rotateY(${x * 40}deg) rotateZ(${x * 24}deg)`;
      }}
      onPointerLeave={() => { if (art.current) art.current.style.transform = ""; }}>
      <svg ref={art} viewBox="-190 -182 380 348" fill="none" stroke="currentColor" aria-hidden>
        <g key={index}>
          {drawings[index].map((props, i) => (
            <circle key={i} r="40" {...props} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
      <span className="flex items-center gap-2">
        <span aria-live="polite">0{index + 1} / {title}</span>
        <RotateCw size={13} aria-hidden />
      </span>
    </button>
  );
}
