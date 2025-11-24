import { ContentData, Experience, Project, Education } from './types';

export const EMAIL = "frikel.mostafa00@gmail.com";
export const PHONE = "+212 650 958 675";
export const ADDRESS = "N 994 Lots Riad Ret Sefrou Fes";

export const SKILLS = {
  frontend: ["HTML", "CSS", "JavaScript", "ReactJS", "Bootstrap", "WordPress", "Tailwind CSS"],
  backend: ["PHP", "Laravel", "MySQL", "MongoDB"],
  tools: ["Git", "GitHub", "SCRUM", "Microsoft Office"],
};

export const CONTENT: Record<string, ContentData> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      role: "Web Developer",
      greeting: "Hello, I'm Mostafa Frikel",
      description: "A passionate developer crafting elegant, functional, and user-centric web experiences. Specializing in the React & Laravel ecosystems.",
      cta: "View My Work",
      downloadCv: "Download Resume",
    },
    about: {
      title: "About Me",
      bio: "I am a dedicated Web Developer based in Fès, Morocco. My journey in technology is driven by a desire to solve complex problems through clean code. I specialize in building full-stack applications, from intuitive front-end interfaces using ReactJS to robust back-end systems with Laravel.",
      skillsTitle: "Technical Expertise",
      languagesTitle: "Languages",
      hobbiesTitle: "Hobbies",
    },
    experience: {
      title: "Professional Experience",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "A selection of my recent work in web development.",
    },
    education: {
      title: "Education",
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Have a project in mind or want to discuss a new opportunity?",
      email: "Email Me",
      phone: "Call Me",
      address: "Location",
      sendButton: "Send Message",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      experience: "Expériences",
      projects: "Projets",
      contact: "Contact",
    },
    hero: {
      role: "Développeur Web",
      greeting: "Bonjour, je suis Mostafa Frikel",
      description: "Un développeur passionné créant des expériences web élégantes, fonctionnelles et centrées sur l'utilisateur. Spécialisé dans les écosystèmes React & Laravel.",
      cta: "Voir mes projets",
      downloadCv: "Télécharger CV",
    },
    about: {
      title: "À propos de moi",
      bio: "Je suis un développeur Web dédié basé à Fès, au Maroc. Mon parcours technologique est motivé par le désir de résoudre des problèmes complexes grâce à un code propre. Je me spécialise dans la création d'applications full-stack, des interfaces front-end intuitives utilisant ReactJS aux systèmes back-end robustes avec Laravel.",
      skillsTitle: "Compétences Techniques",
      languagesTitle: "Langues",
      hobbiesTitle: "Loisirs",
    },
    experience: {
      title: "Expérience Professionnelle",
    },
    projects: {
      title: "Projets Récents",
      subtitle: "Une sélection de mes travaux récents en développement web.",
    },
    education: {
      title: "Formation",
    },
    contact: {
      title: "Contactez-moi",
      subtitle: "Vous avez un projet en tête ou souhaitez discuter d'une nouvelle opportunité ?",
      email: "Email",
      phone: "Téléphone",
      address: "Adresse",
      sendButton: "Envoyer le message",
    },
  },
  de: {
    nav: {
      about: "Über mich",
      experience: "Erfahrung",
      projects: "Projekte",
      contact: "Kontakt",
    },
    hero: {
      role: "Webentwickler",
      greeting: "Hallo, ich bin Mostafa Frikel",
      description: "Ein leidenschaftlicher Entwickler, der elegante, funktionale und benutzerzentrierte Web-Erlebnisse schafft. Spezialisiert auf das React- & Laravel-Ökosystem.",
      cta: "Meine Arbeiten",
      downloadCv: "Lebenslauf",
    },
    about: {
      title: "Über mich",
      bio: "Ich bin ein engagierter Webentwickler mit Sitz in Fès, Marokko. Mein Weg in der Technologie wird von dem Wunsch angetrieben, komplexe Probleme durch sauberen Code zu lösen. Ich spezialisiere mich auf die Erstellung von Full-Stack-Anwendungen, von intuitiven Front-End-Schnittstellen mit ReactJS bis hin zu robusten Back-End-Systemen mit Laravel.",
      skillsTitle: "Technische Expertise",
      languagesTitle: "Sprachen",
      hobbiesTitle: "Hobbys",
    },
    experience: {
      title: "Berufserfahrung",
    },
    projects: {
      title: "Ausgewählte Projekte",
      subtitle: "Eine Auswahl meiner jüngsten Arbeiten in der Webentwicklung.",
    },
    education: {
      title: "Ausbildung",
    },
    contact: {
      title: "Kontakt aufnehmen",
      subtitle: "Haben Sie ein Projekt im Sinn oder möchten Sie eine neue Möglichkeit besprechen?",
      email: "E-Mail",
      phone: "Telefon",
      address: "Adresse",
      sendButton: "Nachricht senden",
    },
  },
};

export const EXPERIENCES: Record<string, Experience[]> = {
  en: [
    {
      id: "exp2",
      company: "NewDev Maroc",
      role: "Web Developer",
      period: "July 2025 - Aug 2025",
      description: [
        "Development of an online marketplace.",
        "Created a management system for users and products.",
        "Integration of a secure payment system.",
        "Optimization of the user interface for a better customer experience."
      ]
    },
    {
      id: "exp1",
      company: "NewDev Maroc",
      role: "Web Developer",
      period: "July 2024 - Aug 2024",
      description: [
        "Development of an E-commerce Library platform for selling books online.",
        "Design and development of user interfaces with ReactJS and Bootstrap.",
        "Implementation of the back-end with Laravel and MySQL database management.",
        "Integration of online payment system and order management."
      ]
    }
  ],
  fr: [
    {
      id: "exp2",
      company: "NewDev Maroc",
      role: "Développeur",
      period: "Juillet 2025 - Août 2025",
      description: [
        "Développement d'une marketplace en ligne chez NewDev Maroc.",
        "Création d'un système de gestion des utilisateurs et des produits.",
        "Intégration d'un système de paiement sécurisé.",
        "Optimisation de l'interface utilisateur pour une meilleure expérience client."
      ]
    },
    {
      id: "exp1",
      company: "NewDev Maroc",
      role: "Développeur",
      period: "Juillet 2024 - Août 2024",
      description: [
        "Développement d'un E-commerce Library, une plateforme de vente en ligne de livres.",
        "Conception et développement des interfaces utilisateurs avec ReactJS et Bootstrap.",
        "Mise en place du back-end avec Laravel et gestion de la base de données MySQL.",
        "Intégration du système de paiement en ligne et gestion des commandes."
      ]
    }
  ],
  de: [
    {
      id: "exp2",
      company: "NewDev Maroc",
      role: "Entwickler",
      period: "Juli 2025 - Aug 2025",
      description: [
        "Entwicklung eines Online-Marktplatzes bei NewDev Maroc.",
        "Erstellung eines Verwaltungssystems für Benutzer und Produkte.",
        "Integration eines sicheren Zahlungssystems.",
        "Optimierung der Benutzeroberfläche für ein besseres Kundenerlebnis."
      ]
    },
    {
      id: "exp1",
      company: "NewDev Maroc",
      role: "Entwickler",
      period: "Juli 2024 - Aug 2024",
      description: [
        "Entwicklung einer E-Commerce-Bibliotheksplattform für den Online-Verkauf von Büchern.",
        "Design und Entwicklung von Benutzeroberflächen mit ReactJS und Bootstrap.",
        "Implementierung des Backends mit Laravel und MySQL-Datenbankverwaltung.",
        "Integration des Online-Zahlungssystems und der Bestellverwaltung."
      ]
    }
  ]
};

export const EDUCATION_DATA: Record<string, Education[]> = {
  en: [
    {
      id: "edu1",
      institution: "OFPPT - Fès, Maroc",
      degree: "Specialized Technician in IT Development",
      period: "2022 - 2024",
      details: [
        "Web and mobile programming",
        "Database design and management",
        "IT project management methods"
      ]
    },
    {
      id: "edu2",
      institution: "Abdellah Guennoun - Fès, Maroc",
      degree: "Baccalaureate in Physical Sciences",
      period: "2021 - 2022"
    }
  ],
  fr: [
    {
      id: "edu1",
      institution: "OFPPT - Fès, Maroc",
      degree: "Technicien Spécialisé en Développement Informatique",
      period: "2022 - 2024",
      details: [
        "Programmation web et mobile",
        "Conception et gestion des bases de données",
        "Méthodes de gestion de projet informatique"
      ]
    },
    {
      id: "edu2",
      institution: "Abdellah Guennoun - Fès, Maroc",
      degree: "Baccalauréat Sciences Physiques",
      period: "2021 - 2022"
    }
  ],
  de: [
    {
      id: "edu1",
      institution: "OFPPT - Fès, Marokko",
      degree: "Fachinformatiker für Anwendungsentwicklung",
      period: "2022 - 2024",
      details: [
        "Web- und mobile Programmierung",
        "Datenbankdesign und -management",
        "IT-Projektmanagementmethoden"
      ]
    },
    {
      id: "edu2",
      institution: "Abdellah Guennoun - Fès, Marokko",
      degree: "Abitur in Physik",
      period: "2021 - 2022"
    }
  ]
};

export const PROJECTS_DATA: Record<string, Project[]> = {
  en: [
    {
      id: "p1",
      title: "E-Commerce Library",
      description: "A comprehensive platform for buying and selling books online. Features include a shopping cart, secure checkout, and user reviews.",
      tags: ["ReactJS", "Laravel", "MySQL", "Bootstrap"],
      imageUrl: "https://picsum.photos/seed/library/800/600"
    },
    {
      id: "p2",
      title: "Online Marketplace",
      description: "A multi-vendor marketplace application allowing users to manage products, process orders, and handle secure payments securely.",
      tags: ["Laravel", "React", "Payment API", "UX/UI"],
      imageUrl: "https://picsum.photos/seed/marketplace/800/600"
    },
    {
      id: "p3",
      title: "User Management System",
      description: "An internal tool for managing user roles, permissions, and product inventory with a real-time dashboard.",
      tags: ["PHP", "MySQL", "Admin Panel"],
      imageUrl: "https://picsum.photos/seed/dashboard/800/600"
    }
  ],
  fr: [
    {
      id: "p1",
      title: "Bibliothèque E-Commerce",
      description: "Une plateforme complète pour l'achat et la vente de livres en ligne. Comprend un panier d'achat, un paiement sécurisé et des avis utilisateurs.",
      tags: ["ReactJS", "Laravel", "MySQL", "Bootstrap"],
      imageUrl: "https://picsum.photos/seed/library/800/600"
    },
    {
      id: "p2",
      title: "Marketplace en Ligne",
      description: "Une application de marché multi-vendeurs permettant aux utilisateurs de gérer les produits, traiter les commandes et gérer les paiements en toute sécurité.",
      tags: ["Laravel", "React", "Payment API", "UX/UI"],
      imageUrl: "https://picsum.photos/seed/marketplace/800/600"
    },
    {
      id: "p3",
      title: "Système de Gestion",
      description: "Un outil interne pour gérer les rôles des utilisateurs, les permissions et l'inventaire des produits avec un tableau de bord en temps réel.",
      tags: ["PHP", "MySQL", "Admin Panel"],
      imageUrl: "https://picsum.photos/seed/dashboard/800/600"
    }
  ],
  de: [
    {
      id: "p1",
      title: "E-Commerce-Bibliothek",
      description: "Eine umfassende Plattform für den Online-Kauf und -Verkauf von Büchern. Mit Warenkorb, sicherer Kaufabwicklung und Benutzerbewertungen.",
      tags: ["ReactJS", "Laravel", "MySQL", "Bootstrap"],
      imageUrl: "https://picsum.photos/seed/library/800/600"
    },
    {
      id: "p2",
      title: "Online-Marktplatz",
      description: "Eine Multi-Vendor-Marktplatzanwendung, die es Benutzern ermöglicht, Produkte zu verwalten, Bestellungen zu bearbeiten und Zahlungen sicher abzuwickeln.",
      tags: ["Laravel", "React", "Payment API", "UX/UI"],
      imageUrl: "https://picsum.photos/seed/marketplace/800/600"
    },
    {
      id: "p3",
      title: "Benutzerverwaltung",
      description: "Ein internes Tool zur Verwaltung von Benutzerrollen, Berechtigungen und Produktinventar mit einem Echtzeit-Dashboard.",
      tags: ["PHP", "MySQL", "Admin Panel"],
      imageUrl: "https://picsum.photos/seed/dashboard/800/600"
    }
  ]
};

export const LANGUAGES = {
  en: ["Arabic", "French", "English"],
  fr: ["Arabe", "Français", "Anglais"],
  de: ["Arabisch", "Französisch", "Englisch"]
};

export const HOBBIES = {
  en: ["Football", "Photography", "Travel"],
  fr: ["Football", "Photographie", "Voyage"],
  de: ["Fußball", "Fotografie", "Reisen"]
};