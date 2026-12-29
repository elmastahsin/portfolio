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
    currentRole: "Computer Engineer & Backend Developer at IT KRAFT",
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
      title: "iPad LED – A City That Grows with My Workday",
      description: "Turns a 2014 iPad mini into an LED-style desk display. Every job I finish with Claude Code adds a floor to a pixel Ankara, a balloon flies as high as the gold price, and each song gets its own northern lights. Data from my Mac arrives end-to-end encrypted.",
      techStack: [
        "JavaScript",
        "Web Workers",
        "Web Crypto",
        "Chrome Extension (MV3)",
        "ntfy"
      ],
      keyImpact: "A 2014 iPad stuck on iOS 12 shows my day at a glance, with no app store, no server and no framework.",
      githubLink: "https://github.com/elmastahsin/ipad-led",
      liveLink: "https://elmastahsin.github.io/ipad-led/",
      caseStudyLink: "/blog/old-ipad-led-desk-display",
      visibility: "public"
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
      company: "IT KRAFT",
      role: "Software Developer & Backend Engineer",
      location: "Ankara, Turkey",
      dateRange: "September 2024 - Present",
      responsibilities: [
        "Led training delivery and train-the-trainers programs for engineering teams, accelerating onboarding and technical proficiency.",
        "Contributed to LMS (Learning Management System) platform development, designing scalable backend components and RESTful APIs using Spring (MVC, Data, Security).",
        "Ensured clean architecture, high scalability, and robust code quality across enterprise software solutions."
      ],
      keyAchievements: [
        "Successfully spearheaded train-the-trainers programs while delivering core LMS backend features.",
        "Architected scalable Spring backend components focused on clean architecture and performance."
      ]
    },
    {
      company: "PTTeM",
      role: "Software Developer",
      location: "Ankara, Turkey",
      dateRange: "June 2023 - September 2024",
      responsibilities: [
        "Engineered backend architecture for a high-volume wallet-based gift card platform.",
        "Implemented robust authentication and authorization using Spring Security, Keycloak, and JWT tokens.",
        "Containerized and deployed microservices via Docker & AWS, integrating Elasticsearch for high-speed search operations."
      ],
      keyAchievements: [
        "Launched wallet-based gift card microservices on AWS with Keycloak OAuth2/JWT security.",
        "Integrated Elasticsearch to enable real-time transactional search across gift card services."
      ]
    }
  ],
  education: [
    {
      university: "Middle East Technical University (METU / ODTÜ)",
      degree: "Bachelor of Science (B.S.)",
      department: "Computer Engineering",
      dateRange: "2022 - 2026",
      location: "Ankara, Turkey",
      coursework: ["Data Structures & Algorithms", "Operating Systems", "Database Management Systems", "Software Engineering", "Machine Learning", "Computer Networks"],
      focus: "Comprehensive education in computer engineering, backend microservices, database systems, and artificial intelligence."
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
      title: "iPad LED – İş Günümle Büyüyen Bir Şehir",
      description: "2014 model bir iPad mini'yi LED görünümlü masa ekranına çevirir. Claude Code'la bitirdiğim her iş piksel Ankara'ya bir kat ekler, balon altın fiyatıyla yükselip alçalır, her şarkının kendi kuzey ışıkları olur. Mac'ten gelen veri uçtan uca şifrelidir.",
      techStack: [
        "JavaScript",
        "Web Workers",
        "Web Crypto",
        "Chrome Extension (MV3)",
        "ntfy"
      ],
      keyImpact: "iOS 12'de kalmış bir iPad günümü tek bakışta gösterir: App Store, sunucu ve framework yok.",
      githubLink: "https://github.com/elmastahsin/ipad-led",
      liveLink: "https://elmastahsin.github.io/ipad-led/",
      caseStudyLink: "/blog/old-ipad-led-desk-display",
      visibility: "public"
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
      company: "IT KRAFT",
      role: "Yazılım Geliştirici & Teknik Eğitim Uzmanı",
      location: "Ankara, Türkiye",
      dateRange: "Eylül 2024 - Günümüz",
      responsibilities: [
        "Mühendislik ekipleri için teknik eğitim ve eğitici eğitimi (train-the-trainers) programlarına liderlik etti, oryantasyon sürelerini hızlandırdı.",
        "LMS (Öğrenme Yönetim Sistemi) platformu backend geliştirmesine katkıda bulundu; Spring (MVC, Data, Security) kullanarak ölçeklenebilir RESTful API'ler tasarladı.",
        "Kurumsal yazılım çözümlerinde temiz mimari, yüksek ölçeklenebilirlik ve kod kalitesini sağladı."
      ],
      keyAchievements: [
        "LMS platformu temel backend özelliklerini geliştirirken eğitici eğitimi programlarına başarıyla liderlik etti.",
        "Performans ve temiz mimari odaklı ölçeklenebilir Spring backend bileşenleri inşa etti."
      ]
    },
    {
      company: "PTTeM",
      role: "Yazılım Geliştirici",
      location: "Ankara, Türkiye",
      dateRange: "Haziran 2023 - Eylül 2024",
      responsibilities: [
        "Yüksek hacimli cüzdan tabanlı hediye kartı platformu için backend mimarisi geliştirdi.",
        "Spring Security, Keycloak ve JWT token'ları ile güvenli kimlik doğrulama mimarisini kurdu.",
        "Docker ve AWS üzerinde mikroservis dağıtımları gerçekleştirdi ve Elasticsearch entegrasyonu sağladı."
      ],
      keyAchievements: [
        "Cüzdan tabanlı hediye kartı mikroservislerini AWS üzerinde Keycloak OAuth2/JWT güvenliği ile yayına aldı.",
        "Hediye kartı servislerinde gerçek zamanlı işlem aramalarını sağlamak için Elasticsearch entegre etti."
      ]
    }
  ],
  education: [
    {
      university: "Orta Doğu Teknik Üniversitesi (METU / ODTÜ)",
      degree: "Lisans (B.Sc.)",
      department: "Bilgisayar Mühendisliği",
      dateRange: "2022 - 2026",
      location: "Ankara, Türkiye",
      coursework: ["Veri Yapıları & Algoritmalar", "İşletim Sistemleri", "Veritabanı Yönetim Sistemleri", "Yazılım Mühendisliği", "Makine Öğrenmesi", "Bilgisayar Ağları"],
      focus: "Bilgisayar mühendisliği, backend mikroservisler, veritabanı sistemleri ve yapay zekâ konularında kapsamlı eğitim."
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
