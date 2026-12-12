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
      className={`portfolio-section scroll-mt-16 ${tone === "band" ? "bg-bg-tertiary/60 dark:bg-bg-secondary" : ""}`}
    >
      <div className="portfolio-width">
        <Reveal as="div" className="section-title">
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
