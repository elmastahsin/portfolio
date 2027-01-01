"use client";

import React, { useState } from "react";
import Section from "../ui/Section";
import { useProfile } from "../ProfileContext";
import { useLanguage } from "../LanguageContext";
import { translations } from "@/data/profile";

export default function Contact() {
  const { profile } = useProfile();
  const { language } = useLanguage();
  const tButtons = translations[language].buttons;
  const tSections = translations[language].sections;
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorReason, setErrorReason] = useState<"validation" | "network">("validation");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setErrorReason("validation");
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (!res.ok) throw new Error("Failed to send message");
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Could not send message", err);
      setErrorReason("network");
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
    if (status === "error") setStatus("idle");
  };

  const tr = language === "tr";
  const disabled = status === "sending";

  return (
    <Section id="contact" title={tSections.contactTitle}>
      <div className="contact">
        <div>
          <p>
            {tr
              ? "Backend rolleri, mikroservis mimarileri, ekip eğitimleri ya da sadece tanışmak için yazabilirsiniz."
              : "Write to me about backend roles, microservice architecture, team training, or just to say hello."}
          </p>
          <div className="links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <label>
            {tr ? "Ad soyad" : "Name"}
            <input type="text" name="name" autoComplete="name" value={formState.name} onChange={handleChange} disabled={disabled} />
          </label>
          <label>
            {tr ? "E-posta" : "Email"}
            <input type="email" name="email" autoComplete="email" value={formState.email} onChange={handleChange} disabled={disabled} />
          </label>
          <label>
            {tr ? "Mesaj" : "Message"}
            <textarea name="message" rows={5} value={formState.message} onChange={handleChange} disabled={disabled} />
          </label>
          {status === "success" && (
            <p role="status">{tr ? "Mesajınız gönderildi. En kısa sürede dönüş yapacağım." : "Message sent. I'll get back to you soon."}</p>
          )}
          {status === "error" && (
            <p role="alert">
              {errorReason === "validation"
                ? (tr ? "Ad, e-posta ve mesaj alanlarını doldurun." : "Fill in your name, email and message.")
                : (tr ? "Mesaj gönderilemedi. Tekrar deneyin ya da doğrudan e-posta gönderin." : "Message not sent. Try again, or email me directly.")}
            </p>
          )}
          <button type="submit" disabled={disabled}>{disabled ? tButtons.sending : tButtons.sendMessage}</button>
        </form>
      </div>
    </Section>
  );
}
