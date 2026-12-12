import React from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  /** Band sections sit on a slightly darker paper tone. */
  tone?: "plain" | "band";
  children: React.ReactNode;
}

export default function Section({ id, title, subtitle, tone = "plain", children }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-6 py-14 md:py-20 ${tone === "band" ? "bg-bg-tertiary/60 dark:bg-bg-secondary" : ""}`}
    >
      <div className="max-w-[1152px] mx-auto">
        <Reveal as="div" className="mb-7 md:mb-9">
          <h2 className="headline max-w-3xl">
            {title}
          </h2>
          {subtitle && <p className="headline-muted max-w-3xl">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
