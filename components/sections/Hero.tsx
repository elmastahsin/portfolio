"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BookOpen, Braces, CodeXml, Heart, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";

export default function Hero() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const tr = language === "tr";
  const [selected, setSelected] = useState("profile");
  const editor = useRef<HTMLDialogElement>(null);
  const [pets, setPets] = useState(0);
  const [first, ...surname] = profile.name.trim().split(/\s+/);
  const current = profile.experience[0];
  const files = [
    {
      name: "profile",
      data: {
        name: profile.name,
        basedIn: profile.location,
        company: current?.company,
        focus: profile.about.interests[0],
        github: profile.socials.github?.split("/").filter(Boolean).at(-1),
      },
      link: "#about",
      label: tr ? "Hakkımda" : "About me",
    },
    {
      name: "stack",
      data: Array.isArray(profile.skills)
        ? Object.fromEntries(profile.skills.map((skill) => [skill.title, skill.items]))
        : profile.skills,
      link: "#skills",
      label: tr ? "Yetenekler" : "Explore skills",
    },
    ...(profile.projects.length ? [{
      name: "projects",
      data: profile.projects.map((project) => project.title.split(" – ")[0]),
      link: "#projects",
      label: tr ? "Projeleri gör" : "Explore projects",
    }] : []),
  ];
  const file = files.find((item) => item.name === selected) ?? files[0];
  const lines = JSON.stringify(file.data, null, 2).split("\n");

  return (
    <section id="home" className="cover scroll-mt-16">
      <div className="studio">
        <Image
          src="/ankara-studio.webp"
          alt={tr ? "Gün batımında Ankara manzaralı çalışma odası" : "A developer’s desk overlooking Ankara at sunset"}
          fill
          sizes="(max-width: 760px) 150vw, 100vw"
          loading="eager"
          fetchPriority="high"
          unoptimized
        />
        <button type="button" className="spot monitor" onClick={() => editor.current?.showModal()}
          aria-label={tr ? "Profil dosyalarını aç" : "Open profile files"} aria-haspopup="dialog">
          <span><CodeXml size={16} /></span>
        </button>
        {profile.cvUrl && (
          <a className="spot notebook" href={profile.cvUrl} target="_blank" rel="noopener noreferrer"
            aria-label={translations[language].buttons.downloadCv}>
            <span><BookOpen size={15} /></span>
          </a>
        )}
        <button type="button" className="spot cat" onClick={() => setPets((count) => count + 1)}
          aria-label={tr ? "Kediyi sev" : "Pet the cat"}>
          <span><Heart size={14} /></span>
          {pets > 0 && <Heart key={pets} className="cat-heart" fill="currentColor" aria-hidden="true" />}
        </button>
      </div>
      <div className="portfolio-width cover-body">
        <div className="cover-copy animate-fade-in">
          <p className="cover-status">
            <span aria-hidden="true" />
            {tr ? "Yeni fırsatlara açık" : "Open to new opportunities"}
          </p>
          <h1>{first} <em>{surname.join(" ")}</em></h1>
          <p className="cover-role">{profile.title}</p>

          <div className="cover-links">
            {profile.projects.length > 0 && (
              <a href="#projects" className="cover-primary">
                {tr ? "Projeleri keşfet" : "Explore work"} <ArrowDownRight size={18} />
              </a>
            )}
            {profile.cvUrl && (
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
                {translations[language].buttons.downloadCv} <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>

        <dialog ref={editor} className="profile-editor" aria-label={tr ? "Profil dosyaları" : "Profile files"}>
          <div className="editor-title">
            <CodeXml size={18} />
            <span>{profile.name}</span>
            <button type="button" onClick={() => editor.current?.close()} aria-label={tr ? "Kapat" : "Close"}>
              <X size={18} />
            </button>
          </div>
          <div className="file-bar" role="group" aria-label={tr ? "Profil dosyaları" : "Profile files"}>
            {files.map(({ name }) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === file.name}
                aria-controls="file-content"
                onClick={() => setSelected(name)}
              >
                <Braces size={14} aria-hidden="true" />{name}.json
              </button>
            ))}
          </div>
          <pre key={file.name} id="file-content" tabIndex={0} aria-label={file.name + ".json"}>
            <code>{lines.map((line, index) => {
              const keyEnd = line.indexOf('": ');
              return (
                <span className="file-line" key={index}>
                  <span aria-hidden="true">{index + 1}</span>
                  <span>
                    {keyEnd > 0 && <b>{line.slice(0, keyEnd + 2)}</b>}
                    {line.slice(keyEnd > 0 ? keyEnd + 2 : 0)}
                  </span>
                </span>
              );
            })}</code>
          </pre>
          <div className="editor-foot">
            <a href={file.link} onClick={() => editor.current?.close()}>{file.label} <ArrowDownRight size={16} /></a>
          </div>
        </dialog>

        <div className="cover-foot">
          <span><MapPin size={15} /> {profile.location}</span>
          <div className="flex gap-5">
            {profile.socials.github && <a href={profile.socials.github}>GitHub <ArrowUpRight size={15} /></a>}
            {profile.socials.linkedin && <a href={profile.socials.linkedin}>LinkedIn <ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
