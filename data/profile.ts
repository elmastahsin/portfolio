export interface Socials {
  github?: string;
  linkedin?: string;
  email?: string;
  twitter?: string;
  medium?: string;
  scholar?: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  keyImpact: string;
  githubLink?: string;
  liveLink?: string;
  caseStudyLink?: string;
  // Private repos are listed without a code link; missing means public.
  visibility?: "public" | "private";
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  dateRange: string;
  responsibilities: string[];
  keyAchievements: string[];
}

export interface EducationItem {
  university: string;
  degree: string;
  department: string;
  dateRange: string;
  location: string;
  coursework?: string[];
  focus?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  url?: string;
  description?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  cvUrl?: string;
  profileImage?: string;
  socials: Socials;
  about: {
    bio: string;
    currentRole: string;
    educationSummary: string;
    careerFocus: string;
    interests: string[];
  };
  skills: { title: string; items: string[] }[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  languages: string[];
  themeColor?: "emerald" | "cyan" | "amber" | "fuchsia" | "red";
}

export const translations = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      certifications: "Awards",
      blog: "Blog",
      contact: "Contact",
    },
    sections: {
      aboutTitle: "About",
      aboutSubtitle: "How I work and what I care about.",
      skillsTitle: "Tech specs",
      skillsSubtitle: "The tools I reach for every day.",
      projectsTitle: "Projects",
      projectsSubtitle: "Things I've designed, built and shipped.",
      experienceTitle: "Experience",
      experienceSubtitle: "Where I've worked.",
      educationTitle: "Education",
      educationSubtitle: "Where I studied.",
      certificationsTitle: "Awards & Certifications",
      certificationsSubtitle: "Recognition along the way.",
      contactTitle: "Contact",
      contactSubtitle: "Tell me about your project or role.",
      blogTitle: "Writing",
      blogSubtitle: "Notes on backend engineering.",
    },
    buttons: {
      getInTouch: "Get In Touch",
      downloadCv: "Download CV",
      viewProject: "View Project",
      viewCode: "View Code",
      sendMessage: "Send message",
      sending: "Sending...",
      success: "Message Sent!",
    },
    labels: {
      currentRole: "Current Role",
      educationSummary: "Education",
      careerFocus: "Career Focus",
      interests: "Interests & Focus Areas",
      keyAchievements: "Key Achievements",
    }
  },
  tr: {
    nav: {
      about: "Hakkımda",
      skills: "Yetenekler",
      projects: "Projeler",
      experience: "Deneyim",
      education: "Eğitim",
      certifications: "Ödüller",
      blog: "Blog",
      contact: "İletişim",
    },
    sections: {
      aboutTitle: "Hakkımda",
      aboutSubtitle: "Nasıl çalıştığım ve neyi önemsediğim.",
      skillsTitle: "Teknik özellikler",
      skillsSubtitle: "Her gün kullandığım araçlar.",
      projectsTitle: "Projeler",
      projectsSubtitle: "Tasarlayıp geliştirdiğim ve yayına aldığım işler.",
      experienceTitle: "Deneyim",
      experienceSubtitle: "Çalıştığım yerler.",
      educationTitle: "Eğitim",
      educationSubtitle: "Okuduğum yer.",
      certificationsTitle: "Ödüller & Sertifikalar",
      certificationsSubtitle: "Yol boyunca gelen takdirler.",
      contactTitle: "İletişim",
      contactSubtitle: "Projenizden veya pozisyondan bahsedin.",
      blogTitle: "Yazılar",
      blogSubtitle: "Backend mühendisliği üzerine notlar.",
    },
    buttons: {
      getInTouch: "İletişime Geç",
      downloadCv: "CV İndir",
      viewProject: "Projeyi İncele",
      viewCode: "Kodu İncele",
      sendMessage: "Mesajı gönder",
      sending: "Gönderiliyor...",
      success: "Mesaj Gönderildi!",
    },
    labels: {
      currentRole: "Mevcut Pozisyon",
      educationSummary: "Eğitim Geçmişi",
      careerFocus: "Kariyer Odak Alanı",
      interests: "İlgi ve Odak Alanları",
      keyAchievements: "Öne Çıkan Başarılar",
    }
  }
};

export const profileDataEn: ProfileData = {
  name: "Tahsin Elmas",
  title: "Computer Engineer & Backend Developer",
  tagline: "Computer Engineer & Backend Developer with 3+ years experience in Spring, Microservices, Docker, AWS, and ML Pipelines.",
  location: "Ankara, Turkey",
  email: "tahsinelmasdev@gmail.com",
  cvUrl: "/TahsinELMAS.pdf",
  profileImage: "/images/profile.jpg",
  themeColor: "emerald",
  socials: {
    github: "https://github.com/elmastahsin",
    linkedin: "https://linkedin.com/in/tahsinelmas",
    email: "mailto:tahsinelmasdev@gmail.com"
  },
  about: {
    bio: "Computer Engineer with 3+ years of experience specializing in Java Backend Development and Software Architecture. Proficient in SDLC and Agile methodologies, with strong expertise in Core Java, Spring Framework, Microservices, Kafka, Docker, and AWS. Proven success in developing scalable backend applications and high-performance enterprise systems.",
    currentRole: "Training Delivery Specialist at IT Kraft",
    educationSummary: "B.Sc. in Computer Engineering from Middle East Technical University (METU / ODTÜ)",
    careerFocus: "Architecting scalable enterprise backend applications, microservices, and high-performance software systems.",
    interests: ["Java Backend Architecture", "Spring Framework & Microservices", "Machine Learning & LLM Pipelines", "Cloud & DevOps (Docker, AWS, Kafka)", "Software Engineering & Clean Code"]
  },
  skills: [
    { title: "Programming Languages", items: ["Java", "Python", "Swift", "C", "C++", "SQL", "TypeScript"] },
    { title: "Backend & Tech", items: ["Spring Framework", "FastAPI", "Hibernate", "Microservices", "Kafka", "Docker", "AWS"] },
    { title: "Databases & Tools", items: ["PostgreSQL", "MySQL", "Elasticsearch", "Postman", "Swagger", "Git"] },
    { title: "Mobile & Desktop", items: ["SwiftUI", "macOS Menu Bar Apps", "React Native"] }
  ],
  projects: [
    {
      title: "Gurme – Restaurant Recommendation Platform",
      description: "A restaurant recommendation platform built on Spring Boot REST APIs and PostgreSQL, with a Python recommendation service, all running in Docker.",
      techStack: [
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Python",
        "Docker"
      ],
      keyImpact: "Placed 5th out of 35 projects at METU-CENG Demo Day 2025.",
      liveLink: "https://senior.ceng.metu.edu.tr/2025/GURME/",
      visibility: "private"
    },
    {
      title: "Todo Pay – Statement to Payment Reminders",
      description: "Turns a credit card statement into a payment to-do list. A Spring Boot API with an OCR and LLM pipeline extracts due dates and amounts, and React and Flutter clients schedule reminders. It never touches money or stores card numbers.",
      techStack: [
        "Java 21",
        "Spring Boot",
        "PostgreSQL",
        "Flutter",
        "React",
        "LLM"
      ],
      keyImpact: "Live in production, with reminders 7, 3 and 1 days before each due date.",
      liveLink: "https://todo-pay.tahsinelmas.com",
      visibility: "private"
    },
    {
      title: "The Office – Agent Sessions as a Voxel Office",
      description: "A native macOS app that shows live Claude Code and Gemini agent sessions as animated 3D voxel coworkers. Each session gets a desk, subagents appear beside their parent, and permission prompts can be approved straight from the scene.",
      techStack: [
        "Swift",
        "SwiftUI",
        "SceneKit",
        "SwiftTerm"
      ],
      keyImpact: "Embedded terminal, per-account quota tracking and one-click session takeover, all in one window.",
      visibility: "private"
    },
    {
      title: "Varlık – Wealth & Asset Tracker",
      description: "Tracks gold, foreign currency and crypto holdings in one place, with live prices and portfolio value across asset types.",
      techStack: [
        "TypeScript",
        "React Native",
        "PostgreSQL",
        "Docker"
      ],
      keyImpact: "Live, multi-currency portfolio tracking on web and mobile.",
      liveLink: "https://varlik.tahsinelmas.com",
      visibility: "private"
    },
    {
      title: "DisplayDeck – External Monitor Control for macOS",
      description: "A menu bar app that switches monitor inputs, sets hardware brightness and contrast over DDC/CI, and changes resolution on Apple Silicon Macs.",
      techStack: [
        "Swift",
        "SwiftUI",
        "DDC/CI",
        "Homebrew"
      ],
      keyImpact: "Signed with Developer ID, notarized and installable with one brew command.",
      visibility: "private"
    },
    {
      title: "Spine – AirPods Posture Coach for macOS",
      description: "A menu bar app that reads head tilt from the motion sensors in AirPods, compares it with a calibrated baseline and gives a short spoken nudge after sustained slouching. Fully on-device: no camera, no network, no third-party dependencies.",
      techStack: [
        "Swift",
        "SwiftUI",
        "CoreMotion",
        "XCTest",
        "Homebrew"
      ],
      keyImpact: "MIT-licensed, installable from my Homebrew tap, with unit-tested calibration logic.",
      githubLink: "https://github.com/elmastahsin/spine",
      visibility: "public"
    },
    {
      title: "FocusBlocker – Website & App Blocker for macOS",
      description: "Blocks distracting websites and apps for a set time. A SwiftUI front end talks to a privileged launchd daemon that enforces blocks through the hosts file, DNS cache flushes and app termination.",
      techStack: [
        "Swift",
        "SwiftUI",
        "launchd",
        "Swift Package Manager"
      ],
      keyImpact: "Split app/daemon design with code-signing checks, so quitting the app does not lift a block.",
      githubLink: "https://github.com/elmastahsin/focusblocker",
      visibility: "public"
    },
    {
      title: "LinguaFill – Localized Form Filler",
      description: "A Chrome extension that fills forms with one coherent mock persona in Turkish, English or German, including checksum-valid national IDs, tax IDs, IBANs and Luhn test cards.",
      techStack: [
        "JavaScript",
        "Chrome Extension (MV3)"
      ],
      keyImpact: "Saves QA time on localized forms, where random data fails validation.",
      githubLink: "https://github.com/elmastahsin/fake-filler-extension",
      visibility: "public"
    }
  ],
  experience: [
    {
      company: "IT Kraft",
      role: "Training Delivery Specialist",
      location: "Ankara · Remote",
      dateRange: "Sep 2024 — Present",
      responsibilities: ["I design and deliver training for Java instructors. I also built Spring services for course delivery and instructor workflows."],
      keyAchievements: []
    },
    {
      company: "ÜLKEM",
      role: "Software Engineer",
      location: "Ankara · On-site",
      dateRange: "Feb — Sep 2024",
      responsibilities: ["I worked on PttEM Kart, a gift card platform serving 3,500+ stores and 100+ member businesses. I implemented role-based access with Keycloak and catalog search with Elasticsearch."],
      keyAchievements: []
    },
    {
      company: "ÜLKEM",
      role: "Software Engineering Intern",
      location: "Ankara · On-site",
      dateRange: "Jan — Feb 2024",
      responsibilities: ["I completed my METU winter internship at ÜLKEM before joining the company as a full-time software engineer."],
      keyAchievements: []
    },
    {
      company: "PtteM",
      role: "Software Engineering Intern",
      location: "Ankara · On-site",
      dateRange: "Jul — Aug 2024",
      responsibilities: ["I spent my summer internship working on the wallet-based PttEM Kart platform."],
      keyAchievements: []
    },
    {
      company: "CYDEO",
      role: "Software Engineer",
      location: "Remote",
      dateRange: "Jun 2022 — Jan 2024",
      responsibilities: ["I built Spring Boot and PostgreSQL examples used by 5,000+ learners and ran live coding sessions."],
      keyAchievements: []
    },
  ],
  education: [
    {
      university: "Middle East Technical University (METU / ODTÜ)",
      degree: "Bachelor of Science (B.S.)",
      department: "Computer Engineering",
      dateRange: "2022 - 2026",
      location: "Ankara, Turkey",
      coursework: ["Data Structures & Algorithms", "Operating Systems", "Database Management Systems", "Software Engineering", "Machine Learning", "Computer Networks"],
      focus: "At METU in Ankara, my team built Gurme, a restaurant recommendation platform. We placed fifth at the 2025 CENG Demo Day."
    }
  ],
  certifications: [
    {
      title: "METU-CENG Demo Day 2025 – 5th Place Award",
      issuer: "Middle East Technical University (METU / ODTÜ)",
      date: "2025",
      description: "Ranked 5th out of 35 engineering projects for the Gurme Restaurant Recommendation Platform."
    },
    {
      title: "Java Backend & Cloud Microservices Specialist",
      issuer: "Spring, AWS & Docker Technical Ecosystems",
      date: "2024",
      description: "Specialized experience in Spring Framework, Microservices, Kafka, Docker, Keycloak, and AWS deployments."
    }
  ],
  languages: ["Turkish (Native)", "English (Professional / Fluent)"]
};

export const profileDataTr: ProfileData = {
  name: "Tahsin Elmas",
  title: "Bilgisayar Mühendisi & Yazılım Geliştirici",
  tagline: "Spring, Mikroservisler, Docker, AWS ve ML pipeline'larında 3+ yıl deneyimli Java Backend Geliştirici & Teknik Eğitim Uzmanı.",
  location: "Ankara, Türkiye",
  email: "contact@tahsinelmas.com",
  cvUrl: "/TahsinELMAS.pdf",
  profileImage: "/images/profile.jpg",
  themeColor: "cyan",
  socials: {
    github: "https://github.com/elmastahsin",
    linkedin: "https://linkedin.com/in/tahsinelmas",
    email: "mailto:contact@tahsinelmas.com"
  },
  about: {
    bio: "Java Backend Geliştirme alanında uzmanlaşmış, 3 yılı aşkın deneyime sahip yazılım mühendisi. SDLC ve Agile metodolojilerinde yetkin; Core Java, Spring Framework, Mikroservisler, Kafka, Docker ve AWS konularında güçlü uzmanlık.",
    currentRole: "Bilgisayar Mühendisi & Yazılım Geliştirici",
    educationSummary: "Orta Doğu Teknik Üniversitesi (METU / ODTÜ) — Bilgisayar Mühendisliği (Lisans)",
    careerFocus: "Ölçeklenebilir kurumsal backend uygulamaları ve mikroservisler tasarlamak, yüksek kaliteli teknik eğitim programlarına liderlik etmek.",
    interests: [
      "Java Backend Mimarisi",
      "Spring Framework & Mikroservisler",
      "Makine Öğrenmesi & LLM Pipeline'ları",
      "Bulut & DevOps: Docker · AWS · Kafka"
    ]
  },
  skills: [
    {
      title: "Programlama Dilleri",
      items: [
        "Java",
        "Python",
        "Swift",
        "TypeScript",
        "SQL",
        "C",
        "C++"
      ]
    },
    {
      title: "Backend & Teknolojiler",
      items: [
        "Spring Framework",
        "FastAPI",
        "Hibernate",
        "Microservices",
        "Kafka",
        "Docker",
        "AWS"
      ]
    },
    {
      title: "Veritabanları & Araçlar",
      items: [
        "PostgreSQL",
        "MySQL",
        "Elasticsearch",
        "Postman",
        "Swagger",
        "Git"
      ]
    },
    {
      title: "Mobil & Masaüstü",
      items: [
        "SwiftUI",
        "macOS Menu Bar Apps",
        "React Native",
        "Flutter"
      ]
    }
  ],
  projects: [
    {
      title: "Gurme – Restoran Öneri Platformu",
      description: "Spring Boot REST API'leri ve PostgreSQL üzerine kurulu, Python öneri servisiyle birlikte Docker'da çalışan restoran öneri platformu.",
      techStack: [
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "Python",
        "Docker"
      ],
      keyImpact: "METU-CENG Demo Day 2025'te 35 proje arasında 5. oldu.",
      liveLink: "https://senior.ceng.metu.edu.tr/2025/GURME/",
      visibility: "private"
    },
    {
      title: "Todo Pay – Ekstreden Ödeme Hatırlatıcısına",
      description: "Kredi kartı ekstresini ödeme yapılacaklar listesine çevirir. Spring Boot API'si OCR ve LLM hattıyla son ödeme tarihini ve tutarı çıkarır; React ve Flutter istemcileri hatırlatma kurar. Para hareketi yapmaz, kart numarası saklamaz.",
      techStack: [
        "Java 21",
        "Spring Boot",
        "PostgreSQL",
        "Flutter",
        "React",
        "LLM"
      ],
      keyImpact: "Canlıda; her son ödeme tarihinden 7, 3 ve 1 gün önce hatırlatır.",
      liveLink: "https://todo-pay.tahsinelmas.com",
      visibility: "private"
    },
    {
      title: "The Office – Ajan Oturumları için Voxel Ofis",
      description: "Canlı Claude Code ve Gemini ajan oturumlarını animasyonlu 3D voxel çalışma arkadaşları olarak gösteren yerel macOS uygulaması. Her oturumun bir masası var, alt ajanlar ebeveyninin yanında belirir, izin istekleri sahneden onaylanır.",
      techStack: [
        "Swift",
        "SwiftUI",
        "SceneKit",
        "SwiftTerm"
      ],
      keyImpact: "Gömülü terminal, hesap bazlı kota takibi ve tek tıkla oturum devralma tek pencerede.",
      visibility: "private"
    },
    {
      title: "Varlık – Varlık Takip Uygulaması",
      description: "Altın, döviz ve kripto varlıklarını tek yerde, canlı fiyatlarla ve toplam portföy değeriyle takip eder.",
      techStack: [
        "TypeScript",
        "React Native",
        "PostgreSQL",
        "Docker"
      ],
      keyImpact: "Web ve mobilde canlı, çok para birimli portföy takibi.",
      liveLink: "https://varlik.tahsinelmas.com",
      visibility: "private"
    },
    {
      title: "DisplayDeck – macOS için Harici Monitör Kontrolü",
      description: "Apple Silicon Mac'lerde monitör girişini değiştiren, DDC/CI ile donanım parlaklığı ve kontrastını ayarlayan, çözünürlüğü değiştiren menü çubuğu uygulaması.",
      techStack: [
        "Swift",
        "SwiftUI",
        "DDC/CI",
        "Homebrew"
      ],
      keyImpact: "Developer ID ile imzalı, notarize edilmiş, tek brew komutuyla kurulur.",
      visibility: "private"
    },
    {
      title: "Spine – macOS için AirPods Duruş Koçu",
      description: "AirPods'un hareket sensörlerinden baş eğimini okuyup kalibre edilmiş bir referansla karşılaştıran, uzun süre kambur oturunca kısa bir sesli uyarı veren menü çubuğu uygulaması. Tamamen cihaz üzerinde: kamera yok, ağ yok, üçüncü parti bağımlılık yok.",
      techStack: [
        "Swift",
        "SwiftUI",
        "CoreMotion",
        "XCTest",
        "Homebrew"
      ],
      keyImpact: "MIT lisanslı, kendi Homebrew tap'imden kurulur; kalibrasyon mantığı birim testli.",
      githubLink: "https://github.com/elmastahsin/spine",
      visibility: "public"
    },
    {
      title: "FocusBlocker – macOS için Site ve Uygulama Engelleyici",
      description: "Dikkat dağıtan siteleri ve uygulamaları belirli bir süre engeller. SwiftUI arayüzü, engeli hosts dosyası, DNS önbellek temizleme ve uygulama sonlandırma ile uygulayan yetkili bir launchd servisiyle konuşur.",
      techStack: [
        "Swift",
        "SwiftUI",
        "launchd",
        "Swift Package Manager"
      ],
      keyImpact: "Kod imzası kontrollü uygulama/servis ayrımı sayesinde uygulamayı kapatmak engeli kaldırmaz.",
      githubLink: "https://github.com/elmastahsin/focusblocker",
      visibility: "public"
    },
    {
      title: "LinguaFill – Yerelleştirilmiş Form Doldurucu",
      description: "Formları Türkçe, İngilizce veya Almanca tek tutarlı bir sahte kişiyle dolduran Chrome eklentisi: algoritmaya uygun T.C. kimlik no, vergi no, IBAN ve Luhn test kartları dahil.",
      techStack: [
        "JavaScript",
        "Chrome Extension (MV3)"
      ],
      keyImpact: "Rastgele verinin doğrulamadan geçemediği yerel formlarda test süresini kısaltır.",
      githubLink: "https://github.com/elmastahsin/fake-filler-extension",
      visibility: "public"
    }
  ],
  experience: [
    {
      company: "IT Kraft",
      role: "Teknik Eğitim Uzmanı",
      location: "Ankara · Uzaktan",
      dateRange: "Eyl 2024 — Bugün",
      responsibilities: ["Java eğitmenlerine yönelik eğitimler hazırlıyor ve veriyorum. Eğitim platformunda dersleri ve eğitmenlerin iş akışlarını yöneten Spring servislerini geliştirdim."],
      keyAchievements: []
    },
    {
      company: "ÜLKEM",
      role: "Yazılım Mühendisi",
      location: "Ankara · Ofiste",
      dateRange: "Şub — Eyl 2024",
      responsibilities: ["3.500’den fazla mağazaya ve 100’ü aşkın üye iş yerine hizmet veren PttEM Kart’ta çalıştım. Keycloak ile rol bazlı erişim, Elasticsearch ile katalog araması ekledim."],
      keyAchievements: []
    },
    {
      company: "ÜLKEM",
      role: "Yazılım Mühendisliği Stajyeri",
      location: "Ankara · Ofiste",
      dateRange: "Oca — Şub 2024",
      responsibilities: ["ODTÜ kış stajımı ÜLKEM’de tamamladım. Ardından şirkette tam zamanlı yazılım mühendisi olarak çalışmaya başladım."],
      keyAchievements: []
    },
    {
      company: "PtteM",
      role: "Yazılım Mühendisliği Stajyeri",
      location: "Ankara · Ofiste",
      dateRange: "Tem — Ağu 2024",
      responsibilities: ["Yaz stajımı dijital cüzdan tabanlı PttEM Kart projesinde tamamladım."],
      keyAchievements: []
    },
    {
      company: "CYDEO",
      role: "Yazılım Mühendisi",
      location: "Uzaktan",
      dateRange: "Haz 2022 — Oca 2024",
      responsibilities: ["5.000’den fazla öğrencinin kullandığı Spring Boot ve PostgreSQL örnekleri geliştirdim. Canlı kodlama oturumları düzenledim."],
      keyAchievements: []
    },
  ],
  education: [
    {
      university: "Orta Doğu Teknik Üniversitesi (METU / ODTÜ)",
      degree: "Lisans (B.Sc.)",
      department: "Bilgisayar Mühendisliği",
      dateRange: "2022 - 2026",
      location: "Ankara, Türkiye",
      coursework: ["Veri Yapıları & Algoritmalar", "İşletim Sistemleri", "Veritabanı Yönetim Sistemleri", "Yazılım Mühendisliği", "Makine Öğrenmesi", "Bilgisayar Ağları"],
      focus: "ODTÜ’de ekibimle Gurme adlı restoran öneri platformunu geliştirdik. 2025 CENG Demo Day’de beşinci olduk."
    }
  ],
  certifications: [
    {
      title: "METU-CENG Demo Day 2025 – 5.lik Ödülü",
      issuer: "Orta Doğu Teknik Üniversitesi (METU / ODTÜ)",
      date: "2025",
      description: "Gurme Restoran Öneri Platformu ile 35 mühendislik projesi arasında 5. oldu."
    },
    {
      title: "Machine Learning Specialization",
      issuer: "DeepLearning.AI & Stanford Online",
      date: "2026",
      url: "https://coursera.org/verify/specialization/KPJWRO524IAA",
      description: "Denetimli öğrenme, gelişmiş öğrenme algoritmaları, denetimsiz öğrenme, öneri sistemleri ve pekiştirmeli öğrenmeyi kapsayan 3 kurslu programı tamamladı."
    }
  ],
  languages: ["Türkçe (Ana Dil)", "İngilizce (Profesyonel / Akıcı)"]
};

// Fallback compatibility export
export const profileData: ProfileData = profileDataEn;

// Only upgrade the original two-role seed. Keep custom and admin-managed careers intact.
export function resolveProfile(profile: ProfileData): ProfileData {
  const [kraft, ptt] = profile.experience;
  if (profile.experience.length !== 2 || kraft.company !== "IT KRAFT" ||
    kraft.dateRange !== "September 2024 - Present" || ptt.company !== "PTTeM" ||
    ptt.dateRange !== "June 2023 - September 2024" || ptt.role !== "Software Developer" ||
    !["Software Developer & Training Delivery Specialist", "Software Developer & Backend Engineer"].includes(kraft.role)) {
    return profile;
  }
  return {
    ...profile,
    experience: profileDataEn.experience,
    about: { ...profile.about, currentRole: profileDataEn.about.currentRole },
  };
}
