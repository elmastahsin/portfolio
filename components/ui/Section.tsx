import React from "react";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="home-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
