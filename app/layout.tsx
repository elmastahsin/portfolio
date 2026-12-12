import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
import { ProfileProvider } from "@/components/ProfileContext";
import { LanguageProvider } from "@/components/LanguageContext";
import { getProfile } from "@/lib/database";
import { ProfileData, profileData as defaultProfile } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

async function getProfileData(): Promise<ProfileData> {
  try {
    return await getProfile();
  } catch (e) {
    console.error("Error fetching profile on server side:", e);
    return defaultProfile;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfileData();
  return {
    metadataBase: new URL("https://tahsinelmas.com"),
    title: {
      default: `${profile.name} | ${profile.title}`,
      template: `%s | ${profile.name}`
    },
    description: profile.tagline,
    keywords: [
      "Java Backend Developer",
      "Spring Boot Developer",
      "Microservices Engineer",
      "Software Developer",
      "Computer Engineering",
      "Portfolio",
      ...profile.skills.flatMap(s => s.items)
    ],
    authors: [{ name: profile.name }],
    creator: profile.name,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://tahsinelmas.com",
      title: `${profile.name} | ${profile.title}`,
      description: profile.tagline,
      siteName: `${profile.name} Portfolio`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${profile.name} - ${profile.title}`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name} | ${profile.title}`,
      description: profile.tagline,
      images: ["/og-image.png"]
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico" }
      ],
      apple: "/icon.svg"
    }
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialProfile = await getProfileData();
  // Privacy-friendly analytics (self-hosted Umami). Off unless both are configured.
  const analyticsSrc = process.env.UMAMI_SCRIPT_URL;
  const analyticsId = process.env.UMAMI_WEBSITE_ID;
  // Lets search engines show name, title and profiles for a name search.
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: initialProfile.name,
    jobTitle: initialProfile.title?.trim(),
    url: "https://tahsinelmas.com",
    email: initialProfile.email ? `mailto:${initialProfile.email}` : undefined,
    address: { "@type": "PostalAddress", addressLocality: initialProfile.location },
    alumniOf: initialProfile.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.university })),
    worksFor: initialProfile.experience[0] ? { "@type": "Organization", name: initialProfile.experience[0].company } : undefined,
    knowsAbout: initialProfile.skills.flatMap((s) => s.items),
    sameAs: [initialProfile.socials.github, initialProfile.socials.linkedin].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} ${fraunces.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint, so the stored theme is already on <html>
            when the page renders. Resolving this in an effect instead is what
            made light-theme users see a dark flash on every load. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          // Profile text is admin-editable: escape "<" so it can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        {analyticsSrc && analyticsId && (
          <script defer src={analyticsSrc} data-website-id={analyticsId} />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary antialiased">
        <LanguageProvider>
          <ThemeProvider>
            <ProfileProvider initialProfile={initialProfile}>
              {children}
            </ProfileProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

