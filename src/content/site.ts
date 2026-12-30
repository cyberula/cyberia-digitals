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
      title: "Cyberia Digitals - Servicios Digitales y Productora Multimedia",
      description:
        "Servicios digitales para proyectos ambiciosos. Construí una marca que se recuerda, contenido que gusta y una web que convierte.",
    },
    nav: {
      home: "Inicio",
      services: "Servicios",
      about: "Nosotros",
      contact: "Contacto",
      cta: "Agendá una consulta",
      allServices: "Todos los servicios",
    },
    footer: {
      tagline: "Servicios digitales para proyectos ambiciosos.",
      servicesTitle: "Servicios",
      companyTitle: "Empresa",
      legalTitle: "Legal",
      rights: "Todos los derechos reservados.",
      language: "Idioma",
    },
    home: {
      heroEyebrow: "Servicios digitales y productora multimedia",
      heroTitleA: "Hacé crecer tu idea",
      heroTitleHighlight: "hasta una killer app",
      heroTitleB: "",
      heroSubtitle:
        "Acompañamos a startups ambiciosas a convertir atención en ingresos, construir relaciones de largo plazo y lograr resultados rápidos. Con campañas agresivas y enfocadas en crecimiento, nuestra estrategia compartida supera a cualquier alianza en cada etapa.",
      heroCtaPrimary: "Ver servicios",
      heroCtaSecondary: "Agendá una consulta",
      intro:
        "Somos una agencia digital y powerhouse de desarrollo. Trabajamos con empresas, marcas, organizaciones y personas que todavía crean en el potencial humano. Nuestro equipo es chico, sin intermediarios ni vueltas. Todo lo que hacemos está pensado para durar, escalar y ser fácil de mantener.",
      servicesTitle: "Nuestros servicios",
      servicesSubtitle:
        "Todo lo que tu startup necesita para crecer: marca, contenido, web y distribución, en un solo lugar.",
      servicesCta: "Ver servicio",
      whyTitle: "Servicios digitales y productora multimedia",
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
          title: "Un solo servicio, una sola solución",
          description:
            "Decile basta al teléfono descompuesto entre freelancers, productoras, diseñadores, desarrolladores y publicistas. Nuestro equipo colabora en conjunto en todos los aspectos de tu proyecto para darte una solución final.",
          image: "/assets/2324792894.png",
          imageAlt: "Un solo servicio, una sola solución",
        },
        {
          title: "Soporte, por cualquier cosa, cualquier día",
          description:
            "Olvidate de idas y vueltas con mil e-mails o chatbots AI por cada pequeño bache con cada uno de tus servicios digitales y técnicos. A cada uno de nuestros clientes se le asigna un único asesor, de carne y hueso, on-call.",
          image: "/assets/4088045676.png",
          imageAlt: "Soporte técnico on-call",
        },
        {
          title: "10 años de experiencia: relajate y gozá",
          description:
            "Trabajamos con métodos testeados y medibles para optimizar los procesos de creación y difusión. Automatizando lo automatizable y humanizando lo humano, los resultados reales llegan en tiempo récord.",
          image: "/assets/215325880.png",
          imageAlt: "Resultados que llegan en tiempo récord",
        },
      ],
      howTitle: "Cómo\nTrabajamos",
      howParagraphs: [
        "Desde el primer día integramos diseño, contenido y desarrollo en un mismo flujo.",
        "Las entregas son modulares y los plazos, concretos.",
        "La comunicación es directa y asincrónica, para avanzar sin fricción.",
        "Todo el ecosistema digital vive bajo el mismo techo. No dependemos de factores externos para ningún paso.",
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
        "Te ofrecemos una consulta gratuita con nuestro equipo, que va a analizar tus necesidades y ayudarte a evaluar si somos el socio indicado.",
      ctaButton: "Agendar consulta gratuita",
    },
    about: {
      seoTitle: "Nosotros | Cyberia Digitals - Servicios Digitales y Productora Multimedia",
      seoDescription:
        "Conocé a Cyberia Digitals: un estudio de servicios digitales y producción multimedia que integra estrategia, diseño, desarrollo y contenido en un solo equipo.",
      title: "Sobre nosotros",
      eyebrow: "Quiénes somos",
      intro: [
        "Cyberia Digitals nació de una idea simple: que un proyecto pueda tener todo su universo digital resuelto en un mismo lugar. Somos un estudio independiente que reúne estrategia, diseño, desarrollo, contenido y producción multimedia sin sumar intermediarios ni capas innecesarias.",
        "Trabajamos con marcas, emprendedores y organizaciones que necesitan avanzar con criterio y velocidad. Nuestra forma de trabajo es cercana y directa: pocas reuniones, decisiones claras y entregas concretas que se ven en el producto final. Hoy acompañamos proyectos en desarrollo web, branding modular, SEO, content marketing, redes, publicidad, ofimática y domótica, desarrollo a medida y producción audiovisual.",
      ],
      missionTitle: "Misión",
      mission:
        "Impulsar proyectos que quieren crecer con una base digital sólida, combinando oficio técnico, criterio estético y comunicación honesta para que cada etapa sume.",
      visionTitle: "Visión",
      vision:
        "Convertirnos en el estudio de referencia para quienes buscan resolver su ecosistema digital con un solo interlocutor, sin perder calidad ni identidad.",
      valuesTitle: "Nuestros valores",
      values: [
        { title: "Criterio propio", description: "Cada decisión de diseño y desarrollo responde a un objetivo concreto, no a una moda ni a una plantilla." },
        { title: "Trabajo integrado", description: "Estrategia, estética y tecnología se piensan juntas; así se evitan piezas sueltas y retrabajos." },
        { title: "Comunicación honesta", description: "Decimos lo que se puede, cuándo se entrega y qué esperar. Sin tecnicismos innecesarios ni promesas vacías." },
        { title: "Mirada a largo plazo", description: "Construimos sitios, marcas y sistemas que se pueden mantener y hacer crecer sin volver a empezar." },
      ],
    },
    contact: {
      seoTitle: "Contacto | Cyberia Digitals",
      seoDescription:
        "Contactá a Cyberia Digitals para el crecimiento de tu startup. Respondemos en menos de 24 horas.",
      title: "Contacto",
      eyebrow: "Agendá una consulta",
      intro:
        "Elegí el día y horario que mejor te queden en el calendario y agendá una consulta gratuita con nuestro equipo.",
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
      title: "Cyberia Digitals - Digital Services & Multimedia Production",
      description:
        "Digital services for ambitious projects. Build a brand people remember, content people love, and a website that converts.",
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
      tagline: "Digital services for ambitious projects.",
      servicesTitle: "Services",
      companyTitle: "Company",
      legalTitle: "Legal",
      rights: "All rights reserved.",
      language: "Language",
    },
    home: {
      heroEyebrow: "Digital services & multimedia production",
      heroTitleA: "Grow your idea into a",
      heroTitleHighlight: "killer app",
      heroTitleB: "",
      heroSubtitle:
        "We partner with ambitious startups to turn attention into revenue, build long-lasting business relationships, and deliver fast results. Through aggressive, growth-focused campaigns, our shared strategy outpowers any partnership at every stage.",
      heroCtaPrimary: "See services",
      heroCtaSecondary: "Let's talk",
      intro:
        "We are a digital agency and development powerhouse. We work with companies, brands, organizations and people who still believe in human potential. Our team is small, with no middlemen and no runarounds. Everything we do is built to last, scale and be easy to maintain.",
      servicesTitle: "Our Services",
      servicesSubtitle:
        "Everything your startup needs to grow — brand, content, web and distribution, all in one place.",
      servicesCta: "View service",
      whyTitle: "Digital services & multimedia production",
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
          title: "One service, one solution",
          description:
            "Stop the broken telephone between freelancers, producers, designers, developers and advertisers. Our team collaborates on every aspect of your project to deliver one final solution.",
          image: "/assets/2324792894.png",
          imageAlt: "One service, one solution",
        },
        {
          title: "Support, for anything, any day",
          description:
            "Forget back-and-forth with a thousand emails or AI chatbots for every little bump across your digital and technical services. Each client gets a single, human, on-call advisor.",
          image: "/assets/4088045676.png",
          imageAlt: "On-call technical support",
        },
        {
          title: "10 years of experience: relax and enjoy",
          description:
            "We work with tested, measurable methods to optimize the creation and distribution processes. By automating what can be automated and humanizing what should be human, real results arrive in record time.",
          image: "/assets/215325880.png",
          imageAlt: "Results that arrive in record time",
        },
      ],
      howTitle: "How We\nWork",
      howParagraphs: [
        "From day one we integrate design, content and development into a single flow.",
        "Deliverables are modular and deadlines are concrete.",
        "Communication is direct and asynchronous, to move forward without friction.",
        "The whole digital ecosystem lives under one roof. We don't depend on external factors at any step.",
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
        "We offer a free consultation with our team, who will analyze your needs and help you assess whether we're the right partner.",
      ctaButton: "Book a free consultation",
    },
    about: {
      seoTitle: "About | Cyberia Digitals - Digital Services & Multimedia Production",
      seoDescription:
        "Meet Cyberia Digitals: a digital services and multimedia production studio bringing strategy, design, development and content together under one team.",
      title: "About us",
      eyebrow: "Who we are",
      intro: [
        "Cyberia Digitals was born from a simple idea: a project should be able to solve its entire digital universe in one place. We're an independent studio bringing strategy, design, development, content and multimedia production together, with no unnecessary middlemen or layers.",
        "We work with brands, entrepreneurs and organizations that need to move forward with judgment and speed. Our process is close and direct: few meetings, clear decisions and concrete deliverables you can see in the final product. Today we support projects across web development, modular branding, SEO, content marketing, social media, advertising, office IT and home automation, custom development and audiovisual production.",
      ],
      missionTitle: "Mission",
      mission:
        "To help projects that want to grow on a solid digital foundation, combining technical craft, aesthetic judgment and honest communication so every stage adds up.",
      visionTitle: "Vision",
      vision:
        "To become the go-to studio for those who want to solve their digital ecosystem with a single partner, without sacrificing quality or identity.",
      valuesTitle: "Our values",
      values: [
        { title: "Own judgment", description: "Every design and development decision responds to a concrete goal, not a trend or a template." },
        { title: "Integrated work", description: "Strategy, aesthetics and technology are thought through together, avoiding loose pieces and rework." },
        { title: "Honest communication", description: "We say what's possible, when it will be delivered and what to expect. No unnecessary jargon or empty promises." },
        { title: "Long-term view", description: "We build websites, brands and systems that can be maintained and grown without starting over." },
      ],
    },
    contact: {
      seoTitle: "Contact | Cyberia Digitals",
      seoDescription:
        "Contact Cyberia Digitals for your startup's growth. We reply within 24 hours.",
      title: "Contact",
      eyebrow: "Let's talk",
      intro:
        "Pick the day and time that works best for you in the calendar and book a free consultation with our team.",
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
