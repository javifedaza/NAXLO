import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, createContext, useContext, useEffect, useRef } from "react";
import {
  Cloud,
  Headphones,
  Globe2,
  LifeBuoy,
  ShieldCheck,
  Server,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Clock,
  Users,
  Network,
  Linkedin,
  Facebook,
  Menu,
  X,
  Briefcase,
  Rocket,
  HeartHandshake,
  LockKeyhole,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import naxloLogo from "@/assets/naxlo-logo-clean.png";
import heroBg from "@/assets/hero-bg.jpeg";
import heroHelpdeskTeam from "@/assets/hero-helpdesk-team.jpg";
import naxloLogoTransparent from "@/assets/naxlo-logo-name-only.png";


import aboutPeople from "@/assets/about-people.jpg";
import aboutResponse from "@/assets/about-response.jpg";
import aboutSecurity from "@/assets/about-security.jpg";
import aboutCrossborder from "@/assets/about-crossborder.jpg";
import serviceMultilingual from "@/assets/service-multilingual.jpg";
import serviceM365 from "@/assets/service-m365.jpg";
import serviceCloud from "@/assets/service-cloud.jpg";
import serviceHelpdesk from "@/assets/service-helpdesk.jpg";
import serviceNetwork from "@/assets/service-network.jpg";
import serviceSecurity from "@/assets/service-security.jpg";
import careersTeam from "@/assets/careers-team.jpg";

const serviceImages = [
  serviceMultilingual,
  serviceM365,
  serviceCloud,
  serviceHelpdesk,
  serviceNetwork,
  serviceSecurity,
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "NAXLO — Multilingual IT Support & Cloud Services Across North America" },
      {
        name: "description",
        content:
          "NAXLO delivers multilingual IT support, Microsoft 365 administration, cloud services, and remote help desk across North America in English, French, and Spanish.",
      },
      { property: "og:title", content: "NAXLO — Multilingual IT Support & Cloud Services" },
      {
        property: "og:description",
        content: "Professional MSP services across North America in English, French and Spanish.",
      },
    ],
  }),
});

// ---------------- i18n ----------------
type Lang = "en" | "fr" | "es";

const translations = {
  en: {
    nav: { services: "Services", about: "About", why: "Why us", contact: "Contact" },
    hero: {
      paragraph:
        "Operating across North America means helping businesses navigate the challenges of a multilingual and cross-border marketplace. We help small and growing businesses simplify those operations through modern IT support, Microsoft 365 administration, cloud services, networking, cybersecurity, and remote help desk solutions for both internal teams and external customer support operations.",
      cta1: "Request a consultation",
      cta2: "Explore services",
      stats: [
        { k: "24/7", v: "Remote help desk" },
        { k: "3", v: "Languages supported" },
        { k: "NA", v: "Coverage across" },
        { k: "", v: "Custom IT solutions for your business" },
      ],
    },
    band: {
      kicker: "Enterprise-grade",
      title1: "Fast, scalable IT solutions",
      title2: "tailored to the size of your business",
      paragraph:
        "Microsoft 365, Azure, and identity expertise — delivered with the reliability and security posture small and mid-sized businesses across North America expect.",
      cta1: "Talk to an expert",
      cta2: "View capabilities",
    },
    services: {
      kicker: "Services",
      title: "Everything your team needs to run on modern IT",
      paragraph:
        "A focused set of MSP services designed for growing businesses — delivered with transparency and care.",
      learnMore: "Learn more",
      plans: "Flexible service plans available for businesses starting from 10 users and up.",
      requestSupport: "Request support",
      items: [
        {
          title: "Multilingual IT Support",
          desc: "End-user support in English, French, and Spanish — no language barriers, faster resolution.",
          details:
            "Remote and on-site support for teams working in English, French, and Spanish. Includes help with user issues, workstation problems, email access, Teams, printers, connectivity, account support, and troubleshooting.",
        },
        {
          title: "Microsoft 365 Administration",
          desc: "Tenant setup, identity, Exchange, Teams, SharePoint, and security baselines done right.",
          details:
            "Microsoft 365 tenant setup and administration, user management, Exchange Online, Teams, SharePoint, OneDrive, MFA, password resets, license management, onboarding, offboarding, and security best practices.",
        },
        {
          title: "Cloud Services",
          desc: "Migration, optimization, and ongoing management for Azure and modern cloud workloads.",
          details:
            "Cloud consulting and support for small and growing businesses, including Azure basics, migration planning, storage, backup, identity, and infrastructure optimization.",
        },
        {
          title: "Remote Help Desk",
          desc: "Responsive Tier 1–3 support with clear SLAs and proactive ticket follow-through.",
          details:
            "Responsive remote support for daily IT issues, ticket handling, troubleshooting, user assistance, and proactive follow-up so employees remain productive.",
        },
        {
          title: "Networking & Infrastructure",
          desc: "Wi-Fi, routers, switches, VPN, and firewall configuration for reliable office infrastructure.",
          details:
            "Network setup and troubleshooting, Wi-Fi optimization, routers, switches, VPN connectivity, firewall configuration, internet issues, and reliable office infrastructure.",
        },
        {
          title: "Cybersecurity & Data Protection",
          desc: "MFA, endpoint protection, backup strategies, and best-practice hardening included.",
          details:
            "Endpoint protection, MFA, secure configurations, backup strategies, access control, security hardening, and disaster recovery planning.",
        },
      ],
    },
    about: {
      kicker: "About NAXLO",
      title: "A modern MSP built for multilingual North American teams",
      p1: "NAXLO partners with small and mid-sized businesses to deliver dependable IT operations. From Microsoft 365 and cloud infrastructure to day-to-day user support, our team removes friction so yours can focus on the work that matters.",
      p2: "We work in English, French, and Spanish — meeting your people where they are, with clear communication and predictable response times.",
      pillars: [
        { t: "People-first", d: "Real engineers, real conversations." },
        { t: "Fast response", d: "Tickets answered, not parked." },
        { t: "Security built-in", d: "Hardening by default." },
        { t: "Cross-border", d: "One team, all of North America." },
      ],
      aboutPillarDetails: [
        {
          title: "People-first IT support",
          desc: "NAXLO provides human, clear, and practical IT support. We focus on real conversations, simple explanations, and solutions that help employees and customers stay productive.",
        },
        {
          title: "Fast response and follow-up",
          desc: "We help reduce downtime with responsive ticket handling, remote troubleshooting, clear communication, and proactive follow-up until the issue is resolved.",
        },
        {
          title: "Security built into every service",
          desc: "Security is included by default through MFA, endpoint protection, secure configurations, access control, backup planning, and basic hardening for Microsoft 365 and business systems.",
        },
        {
          title: "Support across North America",
          desc: "NAXLO supports businesses operating across Canada, the United States, and Mexico with multilingual communication and reliable remote IT support.",
        },
      ],
    },
    why: {
      kicker: "Why Choose NAXLO",
      title: "Built for the way modern businesses work",
      paragraph:
        "Explore what makes NAXLO the right IT partner for growing teams across North America.",
      items: [
        {
          title: "Fast Response Times",
          desc: "Proactive ticket handling, rapid remote troubleshooting, and responsive communication backed by transparent SLAs so issues are resolved — not parked in a queue.",
        },
        {
          title: "Security & Data Protection",
          desc: "Cybersecurity best practices including endpoint protection, MFA, conditional access, automated backup strategies, and secure cloud configurations to keep your business safe.",
        },
        {
          title: "Networking & Infrastructure",
          desc: "Reliable network setup, firewall configuration, VPN connectivity, Wi-Fi optimization, and ongoing infrastructure monitoring to keep your operations running smoothly.",
        },
        {
          title: "Cloud & Microsoft 365 Expertise",
          desc: "Microsoft 365 administration, Azure support, seamless migrations, identity management, and cloud optimization tuned for performance, security, and cost-efficiency.",
        },
        {
          title: "Small Business Friendly",
          desc: "Scalable IT solutions tailored to growing businesses with small or medium-sized teams — flexible engagements that grow with you, without enterprise overhead.",
        },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Let's talk about your IT",
      paragraph:
        "Tell us about your environment and goals. We typically reply within one business day.",
      serving: "Serving Canada · USA · Mexico",
      name: "Name",
      namePh: "Jane Doe",
      company: "Company",
      companyPh: "Acme Inc.",
      email: "Work email",
      emailPh: "you@company.com",
      message: "How can we help?",
      messagePh: "Tell us about your IT environment, team size, and challenges…",
      send: "Send message",
      sending: "Sending…",
      success: "Thanks — we'll be in touch shortly.",
    },
    footer: { rights: "© 2026 NAXLO. All rights reserved." },
  },
  fr: {
    nav: { services: "Services", about: "À propos", why: "Pourquoi nous", contact: "Contact" },
    hero: {
      paragraph:
        "Opérer en Amérique du Nord, c'est aider les entreprises à naviguer les défis d'un marché multilingue et transfrontalier. Nous aidons les petites entreprises en croissance à simplifier ces opérations grâce à un support TI moderne, à l'administration Microsoft 365, aux services cloud, aux réseaux, à la cybersécurité et aux solutions de centre d'assistance à distance, tant pour les équipes internes que pour les opérations de support client externe.",
      cta1: "Demander une consultation",
      cta2: "Voir les services",
      stats: [
        { k: "24/7", v: "Centre d'assistance" },
        { k: "3", v: "Langues prises en charge" },
        { k: "AN", v: "Couverture en" },
        { k: "", v: "Solutions TI sur mesure pour votre entreprise" },
      ],
    },
    band: {
      kicker: "Qualité entreprise",
      title1: "Des solutions TI rapides et évolutives",
      title2: "adaptées à la taille de votre entreprise",
      paragraph:
        "Expertise Microsoft 365, Azure et identité — livrée avec la fiabilité et la posture de sécurité qu'attendent les PME nord-américaines.",
      cta1: "Parler à un expert",
      cta2: "Voir les capacités",
    },
    services: {
      kicker: "Services",
      title: "Tout ce dont votre équipe a besoin pour fonctionner avec un TI moderne",
      paragraph:
        "Un ensemble ciblé de services MSP pensés pour les entreprises en croissance — livrés avec transparence et attention.",
      learnMore: "En savoir plus",
      plans:
        "Plans de service flexibles disponibles pour les entreprises à partir de 10 utilisateurs.",
      requestSupport: "Demander du support",
      items: [
        {
          title: "Support TI multilingue",
          desc: "Support utilisateur en anglais, français et espagnol — sans barrière linguistique, résolution plus rapide.",
          details:
            "Support à distance et sur site pour les équipes travaillant en anglais, français et espagnol. Inclut l'aide aux problèmes utilisateurs, postes de travail, accès courriel, Teams, imprimantes, connectivité, gestion des comptes et dépannage.",
        },
        {
          title: "Administration Microsoft 365",
          desc: "Configuration de tenant, identité, Exchange, Teams, SharePoint et bases de sécurité bien faites.",
          details:
            "Configuration et administration du tenant Microsoft 365, gestion des utilisateurs, Exchange Online, Teams, SharePoint, OneDrive, MFA, réinitialisation de mots de passe, gestion des licences, intégration, départs et bonnes pratiques de sécurité.",
        },
        {
          title: "Services cloud",
          desc: "Migration, optimisation et gestion continue pour Azure et les charges cloud modernes.",
          details:
            "Conseil et support cloud pour les PME, incluant les bases d'Azure, la planification de migration, le stockage, les sauvegardes, l'identité et l'optimisation de l'infrastructure.",
        },
        {
          title: "Centre d'assistance à distance",
          desc: "Support Tier 1–3 réactif avec SLA clairs et suivi proactif des tickets.",
          details:
            "Support à distance réactif pour les enjeux TI quotidiens, gestion des tickets, dépannage, aide aux utilisateurs et suivi proactif pour maintenir la productivité.",
        },
        {
          title: "Réseau et infrastructure",
          desc: "Wi-Fi, routeurs, commutateurs, VPN et pare-feu pour une infrastructure de bureau fiable.",
          details:
            "Installation et dépannage réseau, optimisation Wi-Fi, routeurs, commutateurs, connectivité VPN, configuration de pare-feu, problèmes Internet et infrastructure de bureau fiable.",
        },
        {
          title: "Cybersécurité et protection des données",
          desc: "MFA, protection des terminaux, stratégies de sauvegarde et renforcement selon les bonnes pratiques.",
          details:
            "Protection des terminaux, MFA, configurations sécurisées, stratégies de sauvegarde, contrôle d'accès, renforcement de la sécurité et plan de reprise après sinistre.",
        },
      ],
    },
    about: {
      kicker: "À propos de NAXLO",
      title: "Un MSP moderne conçu pour les équipes multilingues nord-américaines",
      p1: "NAXLO accompagne les PME afin d'assurer des opérations TI fiables. De Microsoft 365 à l'infrastructure cloud en passant par le support utilisateur quotidien, notre équipe élimine les frictions pour que la vôtre se concentre sur l'essentiel.",
      p2: "Nous travaillons en anglais, français et espagnol — rejoignant vos employés là où ils sont, avec une communication claire et des délais de réponse prévisibles.",
      pillars: [
        { t: "Humain d'abord", d: "De vrais ingénieurs, de vraies discussions." },
        { t: "Réponse rapide", d: "Des tickets traités, pas mis de côté." },
        { t: "Sécurité intégrée", d: "Renforcement par défaut." },
        { t: "Transfrontalier", d: "Une équipe, partout en Amérique du Nord." },
      ],
      aboutPillarDetails: [
        {
          title: "Un support TI axé sur l'humain",
          desc: "NAXLO offre un support TI humain, clair et pratique. Nous privilégions les vraies conversations, les explications simples et les solutions qui aident employés et clients à rester productifs.",
        },
        {
          title: "Réponse rapide et suivi",
          desc: "Nous aidons à réduire les interruptions grâce à une gestion réactive des tickets, un dépannage à distance, une communication claire et un suivi proactif jusqu'à résolution du problème.",
        },
        {
          title: "Sécurité intégrée à chaque service",
          desc: "La sécurité est incluse par défaut via MFA, protection des terminaux, configurations sécurisées, contrôle d'accès, planification des sauvegardes et renforcement de base pour Microsoft 365 et les systèmes d'entreprise.",
        },
        {
          title: "Support partout en Amérique du Nord",
          desc: "NAXLO accompagne les entreprises opérant au Canada, aux États-Unis et au Mexique avec une communication multilingue et un support TI à distance fiable.",
        },
      ],
    },
    why: {
      kicker: "Pourquoi choisir NAXLO",
      title: "Conçu pour la façon dont les entreprises modernes travaillent",
      paragraph:
        "Découvrez pourquoi NAXLO est le bon partenaire TI pour les équipes en croissance en Amérique du Nord.",
      items: [
        {
          title: "Support multilingue",
          desc: "Des techniciens dédiés maîtrisant l'anglais, le français et l'espagnol — au service des entreprises nord-américaines avec une communication claire dans leur langue, dans tous les fuseaux horaires.",
        },
        {
          title: "Temps de réponse rapides",
          desc: "Gestion proactive des tickets, dépannage à distance rapide et communication réactive appuyée par des SLA transparents — les problèmes sont résolus, pas mis en attente.",
        },
        {
          title: "Sécurité et protection des données",
          desc: "Bonnes pratiques de cybersécurité incluant protection des terminaux, MFA, accès conditionnel, stratégies de sauvegarde automatisées et configurations cloud sécurisées.",
        },
        {
          title: "Réseau et infrastructure",
          desc: "Installation réseau fiable, configuration de pare-feu, connectivité VPN, optimisation Wi-Fi et surveillance continue de l'infrastructure.",
        },
        {
          title: "Expertise cloud et Microsoft 365",
          desc: "Administration Microsoft 365, support Azure, migrations fluides, gestion des identités et optimisation cloud axée sur la performance, la sécurité et les coûts.",
        },
        {
          title: "Adapté aux petites entreprises",
          desc: "Solutions TI évolutives pour les équipes en croissance — engagements flexibles qui grandissent avec vous, sans les coûts d'une grande entreprise.",
        },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Parlons de votre TI",
      paragraph:
        "Parlez-nous de votre environnement et de vos objectifs. Nous répondons généralement en un jour ouvrable.",
      serving: "Au service du Canada · États-Unis · Mexique",
      name: "Nom",
      namePh: "Jeanne Tremblay",
      company: "Entreprise",
      companyPh: "Acme Inc.",
      email: "Courriel professionnel",
      emailPh: "vous@entreprise.com",
      message: "Comment pouvons-nous aider ?",
      messagePh:
        "Parlez-nous de votre environnement TI, de la taille de l'équipe et de vos enjeux…",
      send: "Envoyer le message",
      sending: "Envoi…",
      success: "Merci — nous vous contacterons sous peu.",
    },
    footer: { rights: "© 2026 NAXLO. Tous droits réservés." },
  },
  es: {
    nav: { services: "Servicios", about: "Nosotros", why: "Por qué nosotros", contact: "Contacto" },
    hero: {
      paragraph:
        "Operar en Norteamérica significa ayudar a las empresas a navegar los desafíos de un mercado multilingüe y transfronterizo. Ayudamos a las pequeñas empresas en crecimiento a simplificar esas operaciones mediante soporte TI moderno, administración de Microsoft 365, servicios en la nube, redes, ciberseguridad y soluciones de mesa de ayuda remota, tanto para equipos internos como para operaciones de soporte al cliente externo.",
      cta1: "Solicitar una consulta",
      cta2: "Ver servicios",
      stats: [
        { k: "24/7", v: "Mesa de ayuda remota" },
        { k: "3", v: "Idiomas soportados" },
        { k: "NA", v: "Cobertura en" },
        { k: "", v: "Soluciones TI personalizadas para tu negocio" },
      ],
    },
    band: {
      kicker: "Nivel empresarial",
      title1: "Soluciones TI rápidas y escalables",
      title2: "adaptadas al tamaño de tu negocio",
      paragraph:
        "Experiencia en Microsoft 365, Azure e identidad — entregada con la confiabilidad y postura de seguridad que esperan las pymes en Norteamérica.",
      cta1: "Hablar con un experto",
      cta2: "Ver capacidades",
    },
    services: {
      kicker: "Servicios",
      title: "Todo lo que tu equipo necesita para operar con TI moderno",
      paragraph:
        "Un conjunto enfocado de servicios MSP diseñados para empresas en crecimiento — entregados con transparencia y cuidado.",
      learnMore: "Saber más",
      plans: "Planes de servicio flexibles disponibles para empresas a partir de 10 usuarios.",
      requestSupport: "Solicitar soporte",
      items: [
        {
          title: "Soporte TI multilingüe",
          desc: "Soporte a usuarios en inglés, francés y español — sin barreras de idioma, resolución más rápida.",
          details:
            "Soporte remoto y en sitio para equipos que trabajan en inglés, francés y español. Incluye ayuda con problemas de usuarios, estaciones de trabajo, acceso al correo, Teams, impresoras, conectividad, gestión de cuentas y solución de problemas.",
        },
        {
          title: "Administración de Microsoft 365",
          desc: "Configuración de tenant, identidad, Exchange, Teams, SharePoint y bases de seguridad bien hechas.",
          details:
            "Configuración y administración del tenant Microsoft 365, gestión de usuarios, Exchange Online, Teams, SharePoint, OneDrive, MFA, restablecimiento de contraseñas, gestión de licencias, onboarding, offboarding y mejores prácticas de seguridad.",
        },
        {
          title: "Servicios en la nube",
          desc: "Migración, optimización y gestión continua para Azure y cargas de trabajo en la nube modernas.",
          details:
            "Consultoría y soporte en la nube para pymes en crecimiento, incluyendo fundamentos de Azure, planificación de migraciones, almacenamiento, respaldo, identidad y optimización de infraestructura.",
        },
        {
          title: "Mesa de ayuda remota",
          desc: "Soporte Tier 1–3 ágil con SLAs claros y seguimiento proactivo de tickets.",
          details:
            "Soporte remoto ágil para incidencias TI diarias, gestión de tickets, solución de problemas, asistencia a usuarios y seguimiento proactivo para mantener la productividad.",
        },
        {
          title: "Redes e infraestructura",
          desc: "Wi-Fi, routers, switches, VPN y configuración de firewall para una infraestructura de oficina confiable.",
          details:
            "Instalación y solución de problemas de red, optimización Wi-Fi, routers, switches, conectividad VPN, configuración de firewall, problemas de Internet e infraestructura de oficina confiable.",
        },
        {
          title: "Ciberseguridad y protección de datos",
          desc: "MFA, protección de endpoints, estrategias de respaldo y endurecimiento según mejores prácticas.",
          details:
            "Protección de endpoints, MFA, configuraciones seguras, estrategias de respaldo, control de acceso, endurecimiento de seguridad y planificación de recuperación ante desastres.",
        },
      ],
    },
    about: {
      kicker: "Acerca de NAXLO",
      title: "Un MSP moderno construido para equipos multilingües en Norteamérica",
      p1: "NAXLO se asocia con pequeñas y medianas empresas para entregar operaciones TI confiables. Desde Microsoft 365 e infraestructura en la nube hasta el soporte diario al usuario, nuestro equipo elimina la fricción para que el tuyo se enfoque en lo importante.",
      p2: "Trabajamos en inglés, francés y español — encontrando a tu gente donde está, con comunicación clara y tiempos de respuesta predecibles.",
      pillars: [
        { t: "Personas primero", d: "Ingenieros reales, conversaciones reales." },
        { t: "Respuesta rápida", d: "Tickets atendidos, no aparcados." },
        { t: "Seguridad integrada", d: "Endurecimiento por defecto." },
        { t: "Transfronterizo", d: "Un equipo, en toda Norteamérica." },
      ],
      aboutPillarDetails: [
        {
          title: "Soporte TI centrado en las personas",
          desc: "NAXLO proporciona soporte TI humano, claro y práctico. Nos enfocamos en conversaciones reales, explicaciones sencillas y soluciones que ayudan a empleados y clientes a mantenerse productivos.",
        },
        {
          title: "Respuesta rápida y seguimiento",
          desc: "Ayudamos a reducir el tiempo de inactividad con gestión ágil de tickets, solución de problemas remota, comunicación clara y seguimiento proactivo hasta que el problema se resuelva.",
        },
        {
          title: "Seguridad integrada en cada servicio",
          desc: "La seguridad está incluida por defecto mediante MFA, protección de endpoints, configuraciones seguras, control de acceso, planificación de respaldos y endurecimiento básico para Microsoft 365 y sistemas empresariales.",
        },
        {
          title: "Soporte en toda Norteamérica",
          desc: "NAXLO apoya a empresas que operan en Canadá, Estados Unidos y México con comunicación multilingüe y soporte TI remoto confiable.",
        },
      ],
    },
    why: {
      kicker: "Por qué elegir NAXLO",
      title: "Diseñado para la forma en que trabajan las empresas modernas",
      paragraph:
        "Descubre por qué NAXLO es el socio TI adecuado para equipos en crecimiento en toda Norteamérica.",
      items: [
        {
          title: "Soporte multilingüe",
          desc: "Técnicos dedicados que dominan inglés, francés y español — apoyando a empresas norteamericanas con comunicación clara en su idioma, en todas las zonas horarias.",
        },
        {
          title: "Tiempos de respuesta rápidos",
          desc: "Gestión proactiva de tickets, solución remota ágil y comunicación responsiva respaldada por SLAs transparentes — los problemas se resuelven, no se aparcan.",
        },
        {
          title: "Seguridad y protección de datos",
          desc: "Mejores prácticas de ciberseguridad: protección de endpoints, MFA, acceso condicional, estrategias de respaldo automatizadas y configuraciones seguras en la nube.",
        },
        {
          title: "Redes e infraestructura",
          desc: "Instalación de red confiable, configuración de firewall, conectividad VPN, optimización Wi-Fi y monitoreo continuo de la infraestructura.",
        },
        {
          title: "Experiencia en la nube y Microsoft 365",
          desc: "Administración de Microsoft 365, soporte Azure, migraciones fluidas, gestión de identidades y optimización en la nube enfocada en rendimiento, seguridad y costos.",
        },
        {
          title: "Pensado para pymes",
          desc: "Soluciones TI escalables para equipos en crecimiento — colaboraciones flexibles que crecen contigo, sin la carga de una gran empresa.",
        },
      ],
    },
    contact: {
      kicker: "Contacto",
      title: "Hablemos de tu TI",
      paragraph: "Cuéntanos sobre tu entorno y objetivos. Normalmente respondemos en un día hábil.",
      serving: "Atendemos Canadá · EE. UU. · México",
      name: "Nombre",
      namePh: "Juana Pérez",
      company: "Empresa",
      companyPh: "Acme Inc.",
      email: "Correo de trabajo",
      emailPh: "tu@empresa.com",
      message: "¿Cómo podemos ayudar?",
      messagePh: "Cuéntanos sobre tu entorno TI, tamaño del equipo y desafíos…",
      send: "Enviar mensaje",
      sending: "Enviando…",
      success: "Gracias — te contactaremos pronto.",
    },
    footer: { rights: "© 2026 NAXLO. Todos los derechos reservados." },
  },
} as const;

type Dict = (typeof translations)[Lang];
const LangContext = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: "en",
  t: translations.en as Dict,
  setLang: () => {},
});

const useI18n = () => useContext(LangContext);

// ---------------- Components ----------------

function Nav() {
  const { lang, setLang } = useI18n();
  const langs: Lang[] = ["en", "fr", "es"];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: { label: string; href: string }[] = [
    { label: "Services", href: "#services" },
    { label: "Support", href: "#contact" },
    { label: "Careers", href: "#careers" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[oklch(0.10_0.04_255)]/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          : "border-transparent bg-[oklch(0.10_0.04_255)]/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-end px-4 min-[640px]:h-14 min-[640px]:justify-center min-[640px]:px-6">
        {/* Desktop / tablet navigation */}
        <nav className="hidden items-center justify-center text-[12px] font-semibold uppercase tracking-[0.08em] text-white/68 min-[640px]:flex lg:text-[13px]">
          {items.map((it) => (
            <span key={it.label} className="flex items-center">
              <a
                href={it.href}
                className="rounded-sm px-2 py-2 transition-colors duration-200 hover:text-[oklch(0.82_0.15_75)] lg:px-3"
              >
                {it.label}
              </a>
              <span className="text-white/22">|</span>
            </span>
          ))}
          <Link
            to="/portal"
            className="rounded-sm px-2 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/68 transition-colors duration-200 hover:text-[oklch(0.82_0.15_75)] lg:px-3 lg:text-[13px]"
          >
            Client Portal
          </Link>
          <span className="text-white/22">|</span>
          <div className="flex items-center text-[12px] font-semibold uppercase tracking-[0.08em] lg:text-[13px]">
            {langs.map((l, i) => (
              <span key={l} className="flex items-center">
                <button
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-sm px-2 py-2 transition-colors duration-200 lg:px-3 ${
                    lang === l
                      ? "text-[oklch(0.82_0.15_75)]"
                      : "text-white/68 hover:text-[oklch(0.82_0.15_75)]"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
                {i < langs.length - 1 && <span className="text-white/22">|</span>}
              </span>
            ))}
          </div>
        </nav>

        {/* Mobile hamburger */}
        <div className="flex items-center min-[640px]:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-white/80 transition hover:border-white/25 hover:text-white"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[oklch(0.10_0.04_255)]/95 backdrop-blur-xl transition-all duration-300 min-[640px]:hidden ${
          open ? "max-h-[420px]" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 text-sm">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-white/75 transition-colors hover:bg-white/5 hover:text-white"
            >
              {it.label}
            </a>
          ))}
          <Link
            to="/portal"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md border border-[oklch(0.78_0.15_75)]/40 bg-[oklch(0.78_0.15_75)]/10 px-3.5 py-2.5 text-xs font-semibold text-[oklch(0.82_0.15_75)]"
          >
            <LockKeyhole className="h-3.5 w-3.5" />
            Client Portal
          </Link>
          <div className="mt-3 flex items-center justify-center gap-2 border-t border-white/10 pt-3 text-[10px] font-medium uppercase tracking-[0.18em]">
            {langs.map((l, i) => (
              <span key={l} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLang(l)}
                  className={`transition-colors ${
                    lang === l ? "text-[oklch(0.82_0.15_75)]" : "text-white/50 hover:text-white"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
                {i < langs.length - 1 && <span className="text-white/25">·</span>}
              </span>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

type HeroFeature = {
  accent: "headset" | "languages" | "coverage" | "tech";
  message: string;
};

const heroFeatures: HeroFeature[] = [
  {
    accent: "headset",
    message:
      "Submit support requests anytime. Our remote help desk assists internal teams and external customer support across time zones.",
  },
  {
    accent: "languages",
    message:
      "Support available in English, French, and Spanish — fewer barriers across multilingual North American markets.",
  },
  {
    accent: "coverage",
    message:
      "Remote-first IT support for businesses operating across Canada, the United States, and Mexico.",
  },
  {
    accent: "tech",
    message:
      "Microsoft 365, cloud, networking, cybersecurity, and help desk solutions tailored to your business.",
  },
];

function featureIcon(kind: HeroFeature["accent"]) {
  if (kind === "headset") return Headphones;
  if (kind === "languages") return Globe2;
  if (kind === "coverage") return MapPin;
  return Network;
}




// Palette: deep forest green base, brushed silver surfaces, crimson red accent
const HERO_RED = "oklch(0.58 0.20 25)";
const HERO_RED_SOFT = "oklch(0.68 0.18 25)";
const HERO_GREEN = "oklch(0.22 0.05 155)";
const HERO_GREEN_DEEP = "oklch(0.16 0.04 155)";
const HERO_SILVER = "oklch(0.86 0.01 240)";

function Hero() {
  const { t } = useI18n();
  const stats = t.hero.stats;
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      style={{ backgroundColor: HERO_GREEN_DEEP }}
    >
      {/* Background photo of help desk team */}
      <img
        src={heroHelpdeskTeam}
        alt="NAXLO help desk team collaborating on IT support"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      {/* Layered overlays: dark green wash + crimson glow + silver vignette */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `linear-gradient(115deg, ${HERO_GREEN_DEEP} 0%, ${HERO_GREEN_DEEP}f2 35%, ${HERO_GREEN}cc 65%, transparent 100%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{ backgroundColor: HERO_RED }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: HERO_SILVER }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:flex-row lg:items-center lg:gap-14 lg:pt-20">
        {/* Left: logo, paragraph, CTAs */}
        <div className="flex flex-1 flex-col items-center text-center lg:max-w-xl lg:items-center">
          <img
            src={naxloLogoTransparent}
            alt="NAXLO"
            className="h-16 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)] sm:h-20"
          />

          <span
            className="mt-7 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur"
            style={{ borderColor: `${HERO_SILVER}55`, backgroundColor: `${HERO_GREEN}66` }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: HERO_RED_SOFT, boxShadow: `0 0 0 4px ${HERO_RED}33` }}
            />
            North America · EN · FR · ES
          </span>

          <p className="mt-6 max-w-lg text-center text-[15px] leading-relaxed text-white/85 sm:text-base">
            {t.hero.paragraph}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_-14px_oklch(0.55_0.22_25/0.7)] transition-all duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: HERO_RED }}
            >
              {t.hero.cta1}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold text-white/95 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
              style={{ borderColor: `${HERO_SILVER}66`, backgroundColor: `${HERO_GREEN_DEEP}80` }}
            >
              {t.hero.cta2}
            </a>
          </div>
        </div>

        {/* Right: interactive feature cards */}
        <div className="flex-1 lg:max-w-md">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {heroFeatures.map((f, i) => {
              const Icon = featureIcon(f.accent);
              const stat = stats[i];
              const isAccent = f.accent === "headset" || f.accent === "coverage";
              const offset = i % 2 === 0 ? "lg:translate-y-4" : "";
              return (
                <details
                  key={f.accent}
                  className={`group relative overflow-hidden rounded-2xl border px-3 py-3 backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-1 ${offset}`}
                  style={{
                    backgroundColor: `${HERO_GREEN_DEEP}c2`,
                    borderColor: isAccent ? `${HERO_RED}66` : `${HERO_SILVER}33`,
                    boxShadow: `0 12px 28px -18px ${HERO_GREEN_DEEP}, inset 0 1px 0 ${HERO_SILVER}22`,
                  }}
                >
                  <summary className="flex cursor-pointer list-none flex-col gap-2 [&::-webkit-details-marker]:hidden">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-xl text-white transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110"
                      style={{
                        backgroundColor: isAccent ? HERO_RED : `${HERO_SILVER}1f`,
                        border: `1px solid ${isAccent ? HERO_RED_SOFT : HERO_SILVER}55`,
                      }}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.25} />
                    </div>
                    <div>
                      {stat?.k ? (
                        <div className="text-lg font-semibold leading-none tracking-tight text-white">
                          {stat.k}
                        </div>
                      ) : null}
                      <div
                        className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: HERO_SILVER }}
                      >
                        {stat?.v}
                      </div>
                    </div>
                  </summary>
                  <p className="mt-2.5 text-[11.5px] leading-snug text-white/75">{f.message}</p>
                  {f.accent === "languages" ? (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {["English", "Français", "Español"].map((name) => (
                        <li
                          key={name}
                          className="rounded-full border px-2 py-0.5 text-[10px] font-medium text-white/85"
                          style={{
                            borderColor: `${HERO_SILVER}40`,
                            backgroundColor: `${HERO_GREEN}66`,
                          }}
                        >
                          {name}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <span
                    aria-hidden
                    className="absolute -bottom-10 -right-10 h-20 w-20 rounded-full opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                    style={{ backgroundColor: isAccent ? HERO_RED : HERO_SILVER }}
                  />
                </details>
              );
            })}
          </div>


          <div
            className="mt-6 flex items-center gap-3 rounded-full border px-4 py-2.5 text-[11px] font-medium text-white/80 backdrop-blur"
            style={{ borderColor: `${HERO_SILVER}33`, backgroundColor: `${HERO_GREEN_DEEP}80` }}
          >
            <span
              className="flex h-2 w-2 rounded-full"
              style={{ backgroundColor: HERO_RED_SOFT, boxShadow: `0 0 0 4px ${HERO_RED}33` }}
            />
            Tap a card to read more · Live across NA
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseQuote() {
  return (
    <section
      id="why-choose"
      className="relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #f4f7ff 45%, #ffffff 100%)",
      }}
    >
      {/* Decorative red + blue glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 h-[26rem] w-[26rem] rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: "#1d4ed8" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 h-[26rem] w-[26rem] rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: "#dc2626" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, #dc2626 0%, #ffffff 50%, #1d4ed8 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em]"
          style={{
            borderColor: "#1d4ed833",
            backgroundColor: "#ffffff",
            color: "#1d4ed8",
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "#dc2626" }}
          />
          NAXLO
        </span>

        <h2 className="mt-6 text-center text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Why choose{" "}
          <span style={{ color: "#1d4ed8" }}>NAXLO?</span>{" "}
          <span className="text-slate-400">simple…</span>
        </h2>

        <blockquote className="mt-12 max-w-4xl text-center text-2xl font-medium leading-snug text-slate-800 sm:text-3xl md:text-4xl md:leading-[1.2]">
          <span
            aria-hidden
            className="mr-1 font-serif text-5xl leading-none md:text-6xl"
            style={{ color: "#dc2626" }}
          >
            “
          </span>
          We don't just resolve tickets —{" "}
          <span style={{ color: "#1d4ed8" }}>we keep your business moving.</span>{" "}
          More than support.{" "}
          <span style={{ color: "#dc2626" }}>
            A trusted extension of your team.
          </span>
          <span
            aria-hidden
            className="ml-1 font-serif text-5xl leading-none md:text-6xl"
            style={{ color: "#1d4ed8" }}
          >
            ”
          </span>
        </blockquote>

        <div
          className="mt-12 h-1 w-32 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, #dc2626 0%, #ffffff 50%, #1d4ed8 100%)",
          }}
        />
      </div>
    </section>
  );
}



function EnterpriseBand() {
  const { t } = useI18n();
  return (
    <section
      className="relative overflow-hidden border-t border-border/60"
      style={{
        backgroundImage: `linear-gradient(oklch(0.10 0.05 260 / 0.94), oklch(0.07 0.04 260 / 0.97)), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.12]"
        style={{
          background: "radial-gradient(circle, oklch(0.78 0.15 75) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.18_35)]">
          {t.band.kicker}
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
          {t.band.title1} <span className="text-[oklch(0.82_0.15_75)]">{t.band.title2}</span>
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/70">
          {t.band.paragraph}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="h-12 bg-[oklch(0.78_0.15_75)] px-8 text-sm font-semibold text-[oklch(0.14_0.06_260)] shadow-[var(--glow-brand)] transition-all hover:bg-[oklch(0.82_0.15_75)]"
          >
            <a href="#contact">
              {t.band.cta1}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-white/20 bg-white/[0.04] px-8 text-sm font-medium text-white/90 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
          >
            <a href="#services">{t.band.cta2}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

// ---------------- Circuit background + scroll reveal ----------------

function CircuitBackground({ density = "md" }: { density?: "sm" | "md" | "lg" }) {
  // Angular motherboard traces — orthogonal routing with 45° elbows,
  // dominated by blue with sparse red accents (matches reference image).
  const paths: { d: string; color: "red" | "blue"; thick?: boolean }[] = [
    { d: "M0 70 L160 70 L200 110 L420 110 L460 70 L700 70", color: "blue", thick: true },
    { d: "M0 150 L120 150 L150 180 L360 180 L390 150 L560 150 L590 180 L780 180", color: "blue" },
    { d: "M0 240 L90 240 L130 280 L130 360 L170 400 L420 400", color: "blue", thick: true },
    { d: "M0 330 L70 330 L100 360 L100 460 L140 500 L320 500 L360 540 L560 540", color: "blue" },
    { d: "M0 460 L60 460 L60 600 L100 640 L260 640 L300 680 L500 680", color: "red" },
    { d: "M1440 110 L1280 110 L1240 150 L1020 150 L980 110 L820 110", color: "blue", thick: true },
    { d: "M1440 220 L1320 220 L1290 250 L1080 250 L1050 220 L880 220", color: "blue" },
    {
      d: "M1440 350 L1340 350 L1310 380 L1310 470 L1280 500 L1080 500",
      color: "blue",
      thick: true,
    },
    { d: "M1440 470 L1360 470 L1330 500 L1330 600 L1290 640 L1100 640", color: "red" },
    { d: "M1440 580 L1300 580 L1270 610 L1060 610 L1030 580 L880 580", color: "blue" },
    { d: "M0 740 L180 740 L220 780 L460 780 L500 820 L740 820", color: "blue" },
    { d: "M1440 760 L1240 760 L1210 790 L1000 790 L970 820 L780 820", color: "blue", thick: true },
    { d: "M0 880 L140 880 L180 920 L420 920", color: "red" },
    { d: "M1440 900 L1280 900 L1250 930 L1040 930", color: "blue" },
  ];
  const nodes: { x: number; y: number; r?: number; color?: "red" | "blue" }[] = [
    { x: 200, y: 110, r: 4 },
    { x: 460, y: 70, r: 3.2 },
    { x: 130, y: 280, r: 3.6 },
    { x: 170, y: 400, r: 4 },
    { x: 360, y: 540 },
    { x: 60, y: 600, color: "red", r: 4 },
    { x: 1240, y: 150, r: 4 },
    { x: 980, y: 110 },
    { x: 1310, y: 380, r: 3.6 },
    { x: 1280, y: 500, r: 4 },
    { x: 1330, y: 500, color: "red", r: 3.6 },
    { x: 1270, y: 610 },
    { x: 220, y: 780 },
    { x: 500, y: 820, color: "red", r: 4 },
    { x: 1210, y: 790, r: 3.6 },
    { x: 180, y: 920, color: "red" },
  ];
  const shown = density === "sm" ? 6 : density === "lg" ? paths.length : 10;
  const ref = useRef<SVGSVGElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("circuit-on");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.14]"
        style={{
          background: "radial-gradient(circle, oklch(0.62 0.22 25) 0%, transparent 65%)",
          filter: "blur(90px)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[-8%] h-[640px] w-[640px] rounded-full opacity-[0.22]"
        style={{
          background: "radial-gradient(circle, oklch(0.5 0.18 250) 0%, transparent 65%)",
          filter: "blur(110px)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.8 0.05 240) 1px, transparent 1px), linear-gradient(90deg, oklch(0.8 0.05 240) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
      <svg
        ref={ref}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {paths.slice(0, shown).map((p, i) => (
          <path
            key={i}
            d={p.d}
            className={`circuit-line ${p.color} ${p.thick ? "thick" : ""}`}
            style={{ animationDelay: `${0.15 + i * 0.12}s` }}
          />
        ))}
        {nodes.slice(0, shown + 6).map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r ?? 2.4}
            className={`circuit-node ${n.color === "red" ? "red" : ""}`}
            style={{ animationDelay: `${0.8 + i * 0.08}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// Shared dark section base classes
const darkSection =
  "relative overflow-hidden border-t border-white/5 bg-[oklch(0.13_0.04_255)] text-white/85";

// ---------------- Sections ----------------

const serviceIcons = [Headphones, Server, Cloud, LifeBuoy, Network, ShieldCheck];

function Services() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? t.services.items[openIndex] : null;
  const ActiveIcon = openIndex !== null ? serviceIcons[openIndex] : null;
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="services" className={`${darkSection} py-20 md:py-24`}>
      <CircuitBackground density="md" />
      <div ref={reveal} className="reveal relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.22_25)]">
            {t.services.kicker}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[oklch(0.82_0.15_75)] md:text-5xl">
            {t.services.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">{t.services.paragraph}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group relative isolate overflow-hidden rounded-xl border border-white/10 text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[oklch(0.7_0.22_25)]/50 hover:shadow-[0_20px_50px_-15px_oklch(0.62_0.22_25/0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.7_0.22_25)]/60"
              >
                {/* Background image */}
                <img
                  src={serviceImages[i]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:opacity-55"
                />
                {/* Dark blue overlay for readability */}
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[oklch(0.14_0.06_260)]/95 via-[oklch(0.16_0.07_260)]/85 to-[oklch(0.10_0.05_260)]/95 transition-opacity duration-500 group-hover:from-[oklch(0.14_0.06_260)]/90 group-hover:to-[oklch(0.10_0.05_260)]/85" />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="relative p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[oklch(0.7_0.22_25)]/15 text-[oklch(0.82_0.2_25)] ring-1 ring-[oklch(0.7_0.22_25)]/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
                    {s.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[oklch(0.82_0.2_25)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {t.services.learnMore} <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-white/50">
          {t.services.plans}
        </p>
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="overflow-hidden border-slate-200 bg-white p-0 text-slate-900 sm:max-w-lg">
          {active && ActiveIcon && openIndex !== null && (
            <div className="relative">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={serviceImages[openIndex]}
                  alt=""
                  loading="lazy"
                  width={1024}
                  height={640}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
              </div>
              <div className="px-6 pb-6 pt-2">
                <DialogHeader className="items-center text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[oklch(0.7_0.22_25)]/10 text-[oklch(0.55_0.22_25)] ring-1 ring-[oklch(0.7_0.22_25)]/30">
                    <ActiveIcon className="h-6 w-6" />
                  </div>
                  <DialogTitle className="text-2xl font-semibold tracking-tight text-[oklch(0.62_0.16_75)]">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="mx-auto max-w-md text-center text-base leading-relaxed text-slate-700">
                    {active.details}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 flex justify-center">
                  <Button
                    asChild
                    size="sm"
                    className="h-9 bg-[oklch(0.62_0.22_25)] px-5 text-white hover:bg-[oklch(0.68_0.22_25)]"
                  >
                    <a href="#contact" onClick={() => setOpenIndex(null)}>
                      {t.services.requestSupport} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

const aboutIcons = [Users, Clock, ShieldCheck, Globe2];
const aboutImages = [aboutPeople, aboutResponse, aboutSecurity, aboutCrossborder];

function About() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? t.about.aboutPillarDetails[openIndex] : null;
  const ActiveIcon = openIndex !== null ? aboutIcons[openIndex] : null;
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section id="about" className={`${darkSection} bg-[oklch(0.11_0.04_255)] py-20 md:py-24`}>
      <CircuitBackground density="sm" />
      <div ref={reveal} className="reveal relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.22_25)]">
            {t.about.kicker}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[oklch(0.82_0.15_75)] md:text-5xl">
            {t.about.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-white/65">{t.about.p1}</p>
          <p className="mx-auto mt-4 max-w-2xl text-white/65">{t.about.p2}</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {t.about.pillars.map((p, i) => {
            const Icon = aboutIcons[i];
            return (
              <button
                key={p.t}
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group relative overflow-hidden rounded-xl border border-white/10 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[oklch(0.7_0.22_25)]/40 hover:shadow-[0_10px_40px_-15px_oklch(0.62_0.22_25/0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.7_0.22_25)]/60"
              >
                <img
                  src={aboutImages[i]}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={800}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-opacity duration-300 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.09_0.04_255)] via-[oklch(0.11_0.04_255)]/85 to-[oklch(0.11_0.04_255)]/40" />
                <div className="relative p-5">
                  <Icon className="h-5 w-5 text-[oklch(0.82_0.2_25)] drop-shadow-[0_2px_6px_oklch(0_0_0/0.6)] transition-transform duration-300 group-hover:scale-105" />
                  <div className="mt-16 font-semibold text-white drop-shadow-[0_2px_6px_oklch(0_0_0/0.7)]">
                    {p.t}
                  </div>
                  <div className="mt-1 text-sm text-white/75 drop-shadow-[0_2px_6px_oklch(0_0_0/0.7)]">
                    {p.d}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[oklch(0.82_0.2_25)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {t.services.learnMore} <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent className="overflow-hidden border-slate-200 bg-white p-0 text-slate-900 sm:max-w-lg">
          {active && ActiveIcon && openIndex !== null && (
            <div className="relative">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={aboutImages[openIndex]}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
              </div>
              <div className="px-6 pb-6 pt-2">
                <DialogHeader className="items-center text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-[oklch(0.7_0.22_25)]/10 text-[oklch(0.55_0.22_25)] ring-1 ring-[oklch(0.7_0.22_25)]/30">
                    <ActiveIcon className="h-6 w-6" />
                  </div>
                  <DialogTitle className="text-2xl font-semibold tracking-tight text-[oklch(0.62_0.16_75)]">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="mx-auto max-w-md text-center text-base leading-relaxed text-slate-700">
                    {active.desc}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 flex justify-center">
                  <Button
                    asChild
                    size="sm"
                    className="h-9 bg-[oklch(0.62_0.22_25)] px-5 text-white hover:bg-[oklch(0.68_0.22_25)]"
                  >
                    <a href="#contact" onClick={() => setOpenIndex(null)}>
                      {t.services.requestSupport} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

const whyIcons = [Globe2, Clock, ShieldCheck, Network, Cloud, Users];

function Why() {
  const { t } = useI18n();
  const reveal = useReveal<HTMLDivElement>();
  return (
    <section id="why" className={`${darkSection} py-20 md:py-24`}>
      <CircuitBackground density="md" />
      <div ref={reveal} className="reveal relative mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.22_25)]">
            {t.why.kicker}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[oklch(0.82_0.15_75)] md:text-5xl">
            {t.why.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">{t.why.paragraph}</p>
        </div>
        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {t.why.items.map((r, i) => {
            const Icon = whyIcons[i];
            return (
              <AccordionItem
                key={r.title}
                value={`item-${i}`}
                className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] px-6 backdrop-blur-sm transition-all hover:border-[oklch(0.7_0.22_25)]/40 hover:bg-white/[0.05] data-[state=open]:border-[oklch(0.7_0.22_25)]/50 data-[state=open]:bg-white/[0.05] data-[state=open]:shadow-[0_8px_30px_-12px_oklch(0.62_0.22_25/0.4)]"
              >
                <AccordionTrigger className="py-5 text-white hover:no-underline [&>svg]:text-white/70">
                  <div className="flex items-center gap-4 text-left">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[oklch(0.7_0.22_25)]/10 text-[oklch(0.78_0.2_25)] ring-1 ring-[oklch(0.7_0.22_25)]/25 transition-colors group-data-[state=open]:bg-[oklch(0.62_0.22_25)] group-data-[state=open]:text-white group-data-[state=open]:ring-[oklch(0.62_0.22_25)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-base font-semibold text-white md:text-lg">{r.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-14 pr-2 text-sm leading-relaxed text-white/65 md:text-base">
                  {r.desc}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}

function Contact() {
  const { t, lang } = useI18n();
  const [loading, setLoading] = useState(false);
  const reveal = useReveal<HTMLDivElement>();
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "")
      .trim()
      .slice(0, 100);
    const company = String(fd.get("company") || "")
      .trim()
      .slice(0, 100);
    const email = String(fd.get("email") || "")
      .trim()
      .slice(0, 255);
    const message = String(fd.get("message") || "")
      .trim()
      .slice(0, 2000);
    try {
      const res = await fetch("/api/public/contact-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company: company || undefined,
          email,
          message,
          language: lang,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      toast.success(t.contact.success);
    } catch (err) {
      console.error("Contact submission failed", err);
      toast.error("Something went wrong. Please email info@naxlo.ca directly.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <section id="contact" className={`${darkSection} bg-[oklch(0.10_0.04_255)] py-20 md:py-24`}>
      <CircuitBackground density="lg" />
      <div ref={reveal} className="reveal relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.22_25)]">
            {t.contact.kicker}
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[oklch(0.82_0.15_75)] md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">{t.contact.paragraph}</p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="md:pl-6">
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-white/70">
                <Mail className="h-4 w-4 text-[oklch(0.78_0.2_25)]" />
                <a href="mailto:info@naxlo.ca" className="transition-colors hover:text-white">
                  info@naxlo.ca
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <Phone className="h-4 w-4 text-[oklch(0.78_0.2_25)]" />
                <a href="tel:+18198158650" className="transition-colors hover:text-white">
                  819-815-8650
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="h-4 w-4 text-[oklch(0.78_0.2_25)]" />
                <span>{t.contact.serving}</span>
              </div>
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="h-4 w-4 text-[oklch(0.78_0.2_25)]" />
                <a
                  href="https://maps.google.com/?q=1650+Av+Lincoln,+Montréal,+QC+H3H+1H1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  1650 Av Lincoln, Montréal, QC H3H 1H1
                </a>
              </div>
            </div>
          </div>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md shadow-[0_20px_60px_-30px_oklch(0.62_0.22_25/0.4)] md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-white/80" htmlFor="name">
                  {t.contact.name}
                </label>
                <Input
                  id="name"
                  name="name"
                  required
                  className="mt-2 border-white/15 bg-white/[0.04] text-white placeholder:text-white/35 focus-visible:ring-[oklch(0.7_0.22_25)]/50"
                  placeholder={t.contact.namePh}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80" htmlFor="company">
                  {t.contact.company}
                </label>
                <Input
                  id="company"
                  name="company"
                  className="mt-2 border-white/15 bg-white/[0.04] text-white placeholder:text-white/35 focus-visible:ring-[oklch(0.7_0.22_25)]/50"
                  placeholder={t.contact.companyPh}
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-white/80" htmlFor="email">
                {t.contact.email}
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 border-white/15 bg-white/[0.04] text-white placeholder:text-white/35 focus-visible:ring-[oklch(0.7_0.22_25)]/50"
                placeholder={t.contact.emailPh}
              />
            </div>
            <div className="mt-4">
              <label className="text-sm font-medium text-white/80" htmlFor="message">
                {t.contact.message}
              </label>
              <Textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-2 border-white/15 bg-white/[0.04] text-white placeholder:text-white/35 focus-visible:ring-[oklch(0.7_0.22_25)]/50"
                placeholder={t.contact.messagePh}
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-[oklch(0.62_0.22_25)] text-white shadow-[0_10px_30px_-12px_oklch(0.62_0.22_25/0.6)] hover:bg-[oklch(0.68_0.22_25)]"
              size="lg"
            >
              {loading ? t.contact.sending : t.contact.send}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-[oklch(0.08_0.04_255)] py-10">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={naxloLogo} alt="NAXLO" className="h-7 w-auto opacity-90" />
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/company/naxlo-team/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-[oklch(0.78_0.15_75)]/50 hover:text-[oklch(0.78_0.15_75)] hover:shadow-[0_0_12px_-2px_oklch(0.78_0.15_75/0.3)]"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://www.facebook.com/share/1EtdQ8HN6b/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-[oklch(0.78_0.15_75)]/50 hover:text-[oklch(0.78_0.15_75)] hover:shadow-[0_0_12px_-2px_oklch(0.78_0.15_75/0.3)]"
            aria-label="Facebook"
          >
            <Facebook className="h-4 w-4" />
          </a>
        </div>
        <div className="text-xs text-white/50">{t.footer.rights}</div>
      </div>
    </footer>
  );
}

function Careers() {
  const reveal = useReveal<HTMLDivElement>();
  const perks = [
    {
      icon: Cloud,
      title: "Cloud-first & remote",
      desc: "Modern cloud tooling, Microsoft 365, and a fully remote-friendly support environment across North America.",
    },
    {
      icon: Rocket,
      title: "Growth-focused",
      desc: "Real career progression, mentorship from senior engineers, and certifications funded by NAXLO.",
    },
    {
      icon: HeartHandshake,
      title: "People-first team",
      desc: "Flexible schedules, transparent leadership, and a culture built around mutual respect and curiosity.",
    },
  ];

  return (
    <section id="careers" className={`${darkSection} bg-[oklch(0.10_0.04_255)] py-20 md:py-24`}>
      <CircuitBackground density="sm" />
      <div ref={reveal} className="reveal relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.22_25)]">
              Careers
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-[oklch(0.82_0.15_75)] md:text-5xl">
              Join the NAXLO Team
            </h2>
            <p className="mt-5 max-w-xl text-white/65 leading-relaxed">
              We're building a modern MSP for multilingual North American teams — and we're hiring
              engineers, support specialists, and cloud experts who care about doing IT the right
              way. Remote, supportive, and growth-focused.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 bg-[oklch(0.78_0.15_75)] px-6 text-sm font-semibold text-[oklch(0.14_0.06_260)] shadow-[var(--glow-brand)] transition-all hover:bg-[oklch(0.82_0.15_75)]"
              >
                <a
                  href={`mailto:info@naxlo.ca?subject=${encodeURIComponent(
                    "Resume submission — Join the NAXLO Team",
                  )}&body=${encodeURIComponent(
                    "Hi NAXLO team,\n\nI'd like to apply to join NAXLO. Please find my resume attached.\n\nRole of interest:\nLocation:\nLanguages:\n\nThank you!",
                  )}`}
                >
                  <Briefcase className="mr-1 h-4 w-4" />
                  Submit your resume
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-white/20 bg-white/[0.04] px-6 text-sm font-medium text-white/90 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
              >
                <a href="#contact">
                  Talk to our team
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
              <img
                src={careersTeam}
                alt="NAXLO multilingual IT team collaborating"
                loading="lazy"
                width={1536}
                height={1024}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[oklch(0.10_0.04_255)]/70 via-transparent to-[oklch(0.10_0.04_255)]/30" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, oklch(0.62 0.22 25 / 0.35), transparent 60%), radial-gradient(circle at 70% 70%, oklch(0.5 0.18 250 / 0.45), transparent 60%)",
              }}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[oklch(0.7_0.22_25)]/40 hover:bg-white/[0.05]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.7_0.22_25)]/10 text-[oklch(0.82_0.2_25)] ring-1 ring-[oklch(0.7_0.22_25)]/25 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      <main className="overflow-x-hidden">
        <Nav />
        <Hero />
        <WhyChooseQuote />
        <Services />
        <EnterpriseBand />
        <About />
        <Why />
        <Careers />
        <Contact />
        <Footer />
      </main>
    </LangContext.Provider>
  );
}
