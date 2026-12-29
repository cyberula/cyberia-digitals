export type NavItem = { href: string; label: string };

export type Feature = { title: string; description: string };
export type ValueProp = { title: string; description: string; image: string; imageAlt: string };

export type SiteStrings = {
  meta: { title: string; description: string };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    cta: string;
    allServices: string;
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    companyTitle: string;
    legalTitle: string;
    rights: string;
    language: string;
  };
  home: {
    heroEyebrow: string;
    heroTitleA: string;
    heroTitleHighlight: string;
    heroTitleB: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    intro: string;
    servicesTitle: string;
    servicesSubtitle: string;
    servicesCta: string;
    whyTitle: string;
    whySubtitle: string;
    whyFeatures: Feature[];
    howTitle: string;
    howParagraphs: string[];
    whoTitle: string;
    whoItems: string[];
    valueProps: ValueProp[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  about: {
    seoTitle: string;
    seoDescription: string;
    title: string;
    eyebrow: string;
    intro: string[];
    missionTitle: string;
    mission: string;
    visionTitle: string;
    vision: string;
    valuesTitle: string;
    values: Feature[];
  };
  contact: {
    seoTitle: string;
    seoDescription: string;
    title: string;
    eyebrow: string;
    intro: string;
    formTitle: string;
    formName: string;
    formEmail: string;
    formCompany: string;
    formService: string;
    formServicePlaceholder: string;
    formMessage: string;
    formSubmit: string;
    formSuccess: string;
    infoTitle: string;
    infoEmail: string;
    infoWhatsapp: string;
    infoLocation: string;
    infoLocationValue: string;
    infoHours: string;
    infoHoursValue: string;
  };
};

export const site = {
  es: {
    meta: {
      title: "Cyberia Digitals — Una (mejor) agencia de marketing para startups",
      description:
        "Marketing de crecimiento orgánico para startups ambiciosas. Construí una marca que se recuerda, contenido que gusta y una web que convierte.",
    },
    nav: {
      home: "Inicio",
      services: "Servicios",
      about: "Nosotros",
      contact: "Contacto",
      cta: "Charlemos",
      allServices: "Todos los servicios",
    },
    footer: {
      tagline: "Marketing de crecimiento orgánico para startups ambiciosas.",
      servicesTitle: "Servicios",
      companyTitle: "Empresa",
      legalTitle: "Legal",
      rights: "Todos los derechos reservados.",
      language: "Idioma",
    },
    home: {
      heroEyebrow: "Una (mejor) agencia de marketing para startups",
      heroTitleA: "Hacé crecer tu idea",
      heroTitleHighlight: "hasta una killer app",
      heroTitleB: "",
      heroSubtitle:
        "Acompañamos a startups ambiciosas a convertir atención en ingresos, construir relaciones de largo plazo y lograr resultados rápidos. Con campañas agresivas y enfocadas en crecimiento, nuestra estrategia compartida supera a cualquier alianza en cada etapa.",
      heroCtaPrimary: "Ver servicios",
      heroCtaSecondary: "Hablemos",
      intro:
        "Diseñamos, desarrollamos y comunicamos para marcas, proyectos y personas que todavía crean en el potencial humano. Somos un equipo chico, sin intermediarios ni vueltas. Todo lo que hacemos está pensado para durar, escalar y ser fácil de mantener.",
      servicesTitle: "Nuestros servicios",
      servicesSubtitle:
        "Todo lo que tu startup necesita para crecer: marca, contenido, web y distribución, en un solo lugar.",
      servicesCta: "Ver servicio",
      whyTitle: "Una (mejor) agencia de marketing para startups",
      whySubtitle:
        "¿Buscás un socio de marketing orgánico tan comprometido con tu crecimiento como vos? Nuestro equipo viene de emprendimientos bootstrapped y startups respaldadas por VC, así que sabemos trabajar con recursos limitados, prioridades cambiantes y grandes expectativas.",
      whyFeatures: [
        {
          title: "Especialistas en startups",
          description:
            "Venimos de emprendimientos bootstrapped y startups con respaldo VC: entendemos audiencias, producto y tecnología.",
        },
        {
          title: "Un solo equipo, todo el stack",
          description:
            "Marca, contenido, web, diseño y distribución coordinados bajo un mismo techo, sin fricciones.",
        },
        {
          title: "Resultados, no decks",
          description:
            "Nos metemos a fondo en tu negocio, armamos una estrategia a medida y la ejecutamos rápido, con métricas que importan.",
        },
        {
          title: "Suscripción mensual, facturación clara",
          description:
            "Sin comprometer la calidad por ganancias de corto plazo: facturación fija y transparente, y relaciones de largo plazo.",
        },
      ],
      valueProps: [
        {
          title: "Soporte, por cualquier cosa, cualquier día",
          description:
            "Olvidate de idas y vueltas con mil e-mails o chatbots AI por cada pequeño bache con cada uno de tus servicios digitales y técnicos. A cada uno de nuestros clientes se le asigna un único asesor, de carne y hueso, on-call.",
          image: "/assets/4088045676.png",
          imageAlt: "Soporte técnico on-call",
        },
        {
          title: "Un solo servicio, una sola solución",
          description:
            "Decile basta al teléfono descompuesto entre freelancers, productoras, diseñadores, desarrolladores y publicistas. Nuestro equipo colabora en conjunto en todos los aspectos de tu proyecto para darte una solución final.",
          image: "/assets/2324792894.png",
          imageAlt: "Un solo servicio, una sola solución",
        },
        {
          title: "Es inevitable, relajate y gozá",
          description:
            "Trabajamos con métodos testeados y medibles para optimizar los procesos técnicos y operativos. Automatizando lo automatizable y humanizando lo humano, los resultados reales llegan en tiempo récord.",
          image: "/assets/215325880.png",
          imageAlt: "Resultados que llegan en tiempo récord",
        },
      ],
      howTitle: "Cómo Trabajamos",
      howParagraphs: [
        "Desde el primer día integramos diseño, contenido y desarrollo en un mismo flujo. Las entregas son modulares y los plazos, concretos. La comunicación es directa y asincrónica, para avanzar sin fricción.",
        "Todo el ecosistema digital vive bajo el mismo techo. No dependemos de factores externos para ningún paso. Así, el mantenimiento y el crecimiento son simples y transparentes.",
      ],
      whoTitle: "Con Quién Trabajamos",
      whoItems: [
        "Proyectos que quieran estar online rápido, pero bien.",
        "Personas que busquen soluciones sin tener que coordinar equipos dispersos.",
        "Aquellos que valoren la autonomía, la claridad y el diseño con sentido.",
        "Emprendedores que necesiten delegar tareas sin perder su visión, el control o el tiempo.",
      ],
      ctaTitle: "Agendá una consulta gratuita",
      ctaSubtitle:
        "¡Hablemos de estrategia! No hacemos llamadas de venta: te ofrecemos una consulta gratuita con nuestro equipo, que va a analizar tus necesidades y ayudarte a evaluar si somos el socio indicado.",
      ctaButton: "Agendar consulta gratuita",
    },
    about: {
      seoTitle: "Nosotros | Cyberia Digitals — Una (mejor) agencia de marketing para startups",
      seoDescription:
        "Conocé a Cyberia Digitals, la agencia de marketing de crecimiento orgánico para startups ambiciosas. Nuestra misión, visión y valores.",
      title: "Sobre nosotros",
      eyebrow: "Quiénes somos",
      intro: [
        "Cyberia Digitals es una agencia de marketing de crecimiento orgánico para startups ambiciosas. Unimos marca, contenido, web y crecimiento en un solo equipo para que construyas productos sólidos, audiencias leales y un negocio que compone.",
        "Creemos que el marketing no tiene por qué ser frío ni distante. Trabajamos con método, transparencia y un trato humano directo, para que cada proyecto avance rápido y sin dolores de cabeza.",
      ],
      missionTitle: "Misión",
      mission:
        "Ayudar a las startups a construir marcas que se recuerdan, contenido que gusta y webs que convierten.",
      visionTitle: "Visión",
      vision:
        "Ser el socio de marketing de referencia para las startups, impulsando su crecimiento con experiencias de calidad y resultados claros.",
      valuesTitle: "Nuestros valores",
      values: [
        { title: "Transparencia", description: "Comunicación clara, precios honestos y avances visibles." },
        { title: "Rigor", description: "Método y calidad en cada entregable, sin atajos." },
        { title: "Agilidad", description: "Nos movemos al ritmo de un mercado que no espera." },
        { title: "Cercanía", description: "Trato humano y directo, con un asesor dedicado." },
      ],
    },
    contact: {
      seoTitle: "Contacto | Cyberia Digitals",
      seoDescription:
        "Contactá a Cyberia Digitals para el crecimiento de tu startup. Respondemos en menos de 24 horas.",
      title: "Contacto",
      eyebrow: "Hablemos",
      intro:
        "Contanos sobre tu proyecto y te respondemos con una propuesta concreta en menos de 24 horas.",
      formTitle: "Envianos tu consulta",
      formName: "Nombre",
      formEmail: "Email",
      formCompany: "Empresa o proyecto",
      formService: "Servicio de interés",
      formServicePlaceholder: "Seleccioná un servicio",
      formMessage: "Contanos sobre tu proyecto",
      formSubmit: "Enviar mensaje",
      formSuccess: "¡Gracias! Te contactaremos muy pronto.",
      infoTitle: "Información de contacto",
      infoEmail: "Email",
      infoWhatsapp: "WhatsApp",
      infoLocation: "Ubicación",
      infoLocationValue: "Córdoba, Argentina — trabajamos con todo el mundo",
      infoHours: "Horario",
      infoHoursValue: "Lunes a viernes, 9:00 – 18:00 (ART)",
    },
  },
  en: {
    meta: {
      title: "Cyberia Digitals — A (Better) Marketing Agency for Startups",
      description:
        "Organic growth marketing for ambitious startups. Build a brand people remember, content people love, and a website that converts.",
    },
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
      cta: "Let's talk",
      allServices: "All services",
    },
    footer: {
      tagline: "Organic growth marketing for ambitious startups.",
      servicesTitle: "Services",
      companyTitle: "Company",
      legalTitle: "Legal",
      rights: "All rights reserved.",
      language: "Language",
    },
    home: {
      heroEyebrow: "A (Better) Marketing Agency for Startups",
      heroTitleA: "Grow your idea into a",
      heroTitleHighlight: "killer app",
      heroTitleB: "",
      heroSubtitle:
        "We partner with ambitious startups to turn attention into revenue, build long-lasting business relationships, and deliver fast results. Through aggressive, growth-focused campaigns, our shared strategy outpowers any partnership at every stage.",
      heroCtaPrimary: "See services",
      heroCtaSecondary: "Let's talk",
      intro:
        "We design, develop and communicate for brands, projects and people who still believe in human potential. We're a small team, with no middlemen and no runarounds. Everything we make is built to last, scale and be easy to maintain.",
      servicesTitle: "Our Services",
      servicesSubtitle:
        "Everything your startup needs to grow — brand, content, web and distribution, all in one place.",
      servicesCta: "View service",
      whyTitle: "A (Better) Marketing Agency for Startups",
      whySubtitle:
        "Are you looking for an organic marketing partner that's as committed to your startup's growth as you are? Our team comes from fast-moving bootstrapped ventures and VC-backed startups, so we know how to work with limited resources, shifting priorities, and big expectations.",
      whyFeatures: [
        {
          title: "Startup-native team",
          description:
            "We come from bootstrapped ventures and VC-backed startups: we understand audiences, product and technology.",
        },
        {
          title: "One team, full stack",
          description:
            "Brand, content, web, design and distribution coordinated under one roof, without friction.",
        },
        {
          title: "Results, not decks",
          description:
            "We dive deep into your business, build custom strategies and execute fast — with metrics that matter.",
        },
        {
          title: "Monthly subscription, clear billing",
          description:
            "No compromise on quality for short-term profit: fixed, transparent billing built on long-term partnerships.",
        },
      ],
      valueProps: [
        {
          title: "Support, for anything, any day",
          description:
            "Forget back-and-forth with a thousand emails or AI chatbots for every little bump across your digital and technical services. Each client gets a single, human, on-call advisor.",
          image: "/assets/4088045676.png",
          imageAlt: "On-call technical support",
        },
        {
          title: "One service, one solution",
          description:
            "Stop the broken telephone between freelancers, producers, designers, developers and advertisers. Our team collaborates on every aspect of your project to deliver one final solution.",
          image: "/assets/2324792894.png",
          imageAlt: "One service, one solution",
        },
        {
          title: "It's inevitable, relax and enjoy",
          description:
            "We work with tested, measurable methods to optimize technical and operational processes. By automating what can be automated and humanizing what should be human, real results arrive in record time.",
          image: "/assets/215325880.png",
          imageAlt: "Results that arrive in record time",
        },
      ],
      howTitle: "How We Work",
      howParagraphs: [
        "From day one we integrate design, content and development into a single flow. Deliverables are modular and deadlines are concrete. Communication is direct and asynchronous, to move forward without friction.",
        "The whole digital ecosystem lives under one roof. We don't depend on external factors at any step. That keeps maintenance and growth simple and transparent.",
      ],
      whoTitle: "Who We Work With",
      whoItems: [
        "Projects that want to be online fast, but done right.",
        "People looking for solutions without having to coordinate scattered teams.",
        "Those who value autonomy, clarity and design with purpose.",
        "Entrepreneurs who need to delegate tasks without losing their vision, control or time.",
      ],
      ctaTitle: "Book a Free Consultation",
      ctaSubtitle:
        "Let's talk strategy! We don't do sales calls — we offer a free consultation with our team, who will analyze your needs and help you assess whether we're the right partner.",
      ctaButton: "Book a free consultation",
    },
    about: {
      seoTitle: "About | Cyberia Digitals — A (Better) Marketing Agency for Startups",
      seoDescription:
        "Meet Cyberia Digitals, the organic growth marketing agency for ambitious startups. Our mission, vision and values.",
      title: "About us",
      eyebrow: "Who we are",
      intro: [
        "Cyberia Digitals is an organic growth marketing agency for ambitious startups. We bring brand, content, web and growth together in one team so you build solid products, loyal audiences and a business that compounds.",
        "We believe marketing doesn't have to be cold or distant. We work with method, transparency and a direct human touch, so every project moves fast and without headaches.",
      ],
      missionTitle: "Mission",
      mission:
        "Help startups build brands people remember, content people love, and websites that convert.",
      visionTitle: "Vision",
      vision:
        "Become the go-to marketing partner for startups, driving growth with quality experiences and clear results.",
      valuesTitle: "Our values",
      values: [
        { title: "Transparency", description: "Clear communication, honest pricing and visible progress." },
        { title: "Rigor", description: "Method and quality in every deliverable, no shortcuts." },
        { title: "Agility", description: "We move at the pace of a market that doesn't wait." },
        { title: "Closeness", description: "Human, direct treatment with a dedicated advisor." },
      ],
    },
    contact: {
      seoTitle: "Contact | Cyberia Digitals",
      seoDescription:
        "Contact Cyberia Digitals for your startup's growth. We reply within 24 hours.",
      title: "Contact",
      eyebrow: "Let's talk",
      intro:
        "Tell us about your project and we'll reply with a concrete proposal within 24 hours.",
      formTitle: "Send us your inquiry",
      formName: "Name",
      formEmail: "Email",
      formCompany: "Company or project",
      formService: "Service of interest",
      formServicePlaceholder: "Select a service",
      formMessage: "Tell us about your project",
      formSubmit: "Send message",
      formSuccess: "Thank you! We'll contact you very soon.",
      infoTitle: "Contact information",
      infoEmail: "Email",
      infoWhatsapp: "WhatsApp",
      infoLocation: "Location",
      infoLocationValue: "Córdoba, Argentina — we work worldwide",
      infoHours: "Hours",
      infoHoursValue: "Monday to Friday, 9:00 – 18:00 (ART)",
    },
  },
} as const satisfies Record<"es" | "en", SiteStrings>;

export type SiteLocale = "es" | "en";

export function getSite(locale: string): SiteStrings {
  return locale === "en" ? site.en : site.es;
}

export const CONTACT = {
  email: "hola@cyberia.com.ar",
  whatsapp: "5493512868281",
  whatsappUrl:
    "https://wa.me/5493512868281?text=%C2%A1Hola!%20Quiero%20hablar%20sobre%20un%20proyecto.",
};
