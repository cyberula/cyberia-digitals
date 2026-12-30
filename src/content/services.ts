import type { LucideIcon } from "lucide-react";
import { Code2, Search, Palette, PenTool, Users, Megaphone, MonitorSmartphone, Puzzle, Video } from "lucide-react";

export type ServiceFeature = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };

export type ServiceContent = {
  name: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  features: ServiceFeature[];
  faqs: ServiceFaq[];
};

export type Service = {
  slug: string;
  icon: LucideIcon;
  es: ServiceContent;
  en: ServiceContent;
};

export const services: Service[] = [
  {
    slug: "web-app-development",
    icon: Code2,
    es: {
      name: "Desarrollo Web",
      tagline:
        "Sitios web bellos, de alta conversión, entrega rápida, diseño responsivo y optimizado. Cada proyecto es único: no usamos plantillas ni tomamos atajos.",
      seoTitle: "Desarrollo Web | Cyberia Digitals",
      seoDescription:
        "Registro de dominio, hosting propio, diseño y desarrollo de páginas web y tiendas online, soporte, SEO programático, analítica y soporte técnico 365 días.",
      intro:
        "Registramos tu dominio, configuramos el hosting y diseñamos tu página web o tienda online en pocos días. También damos soporte y mantenimiento a webs preexistentes, con SEO programático, analítica y soporte técnico los 365 días del año.",
      features: [
        {
          title: "Dominio, hosting y mantenimiento",
          description:
            "Registro de dominio, hosting propio, configuración y mantenimiento.",
        },
        {
          title: "Web o tienda online en pocos días",
          description:
            "Diseño y desarrollo de página web o tienda online en pocos días.",
        },
        {
          title: "Soporte de webs preexistentes",
          description: "Soporte y mantenimiento de web preexistente.",
        },
        {
          title: "SEO programático",
          description:
            "Posicionamiento en buscadores con técnicas de SEO programático.",
        },
        {
          title: "Analítica y métricas",
          description: "Análisis de métricas y analíticas de tus visitantes.",
        },
        {
          title: "Soporte técnico 365",
          description: "Soporte técnico los 365 días del año.",
        },
      ],
      faqs: [
        {
          q: "¿Qué incluye el servicio de Desarrollo Web?",
          a: "Registro de dominio, hosting propio, diseño y desarrollo de tu web o tienda online, configuración y mantenimiento, SEO programático, analítica y soporte técnico los 365 días del año.",
        },
        {
          q: "¿En cuánto tiempo está lista mi web?",
          a: "Una página web o tienda online puede estar lista en pocos días. Te damos un cronograma claro desde el primer día.",
        },
        {
          q: "¿Trabajan sobre webs ya existentes?",
          a: "Sí. Damos soporte y mantenimiento a webs preexistentes y las optimizamos.",
        },
        {
          q: "¿Ofrecen SEO y analítica?",
          a: "Sí: posicionamiento en buscadores con SEO programático y análisis de métricas y analíticas de tus visitantes.",
        },
      ],
    },
    en: {
      name: "Web Development",
      tagline:
        "Beautiful, high-conversion websites, fast delivery, responsive and optimized design. Every project is unique: we don't use templates or take shortcuts.",
      seoTitle: "Web Development | Cyberia Digitals",
      seoDescription:
        "Domain registration, own hosting, website and online store design & development, support, programmatic SEO, analytics and 365-day technical support.",
      intro:
        "We register your domain, set up your hosting and design your website or online store in days. We also support and maintain existing sites, with programmatic SEO, analytics and 365-day technical support.",
      features: [
        {
          title: "Domain, hosting & maintenance",
          description:
            "Domain registration, own hosting, configuration and maintenance.",
        },
        {
          title: "Website or online store in days",
          description:
            "Website or online store design and development in just a few days.",
        },
        {
          title: "Support for existing sites",
          description: "Support and maintenance for existing websites.",
        },
        {
          title: "Programmatic SEO",
          description:
            "Search engine positioning with programmatic SEO techniques.",
        },
        {
          title: "Analytics & metrics",
          description: "Analysis of metrics and analytics for your visitors.",
        },
        {
          title: "365-day technical support",
          description: "Technical support 365 days a year.",
        },
      ],
      faqs: [
        {
          q: "What does Web Development include?",
          a: "Domain registration, own hosting, website or online store design and development, configuration and maintenance, programmatic SEO, analytics and 365-day technical support.",
        },
        {
          q: "How long until my site is ready?",
          a: "A website or online store can be ready in just a few days. We give you a clear timeline from day one.",
        },
        {
          q: "Do you work on existing sites?",
          a: "Yes. We support, maintain and optimize existing websites.",
        },
        {
          q: "Do you offer SEO and analytics?",
          a: "Yes: search engine positioning with programmatic SEO and visitor metrics and analytics.",
        },
      ],
    },
  },
  {
    slug: "seo-growth-marketing",
    icon: Search,
    es: {
      name: "SEO & Growth Marketing",
      tagline:
        "Estrategias de posicionamiento claras, medibles y sostenibles. Combinamos SEO técnico, contenido y analítica para que te encuentren las personas correctas.",
      seoTitle: "SEO y Growth Marketing para Startups | Cyberia Digitals",
      seoDescription:
        "Posicionamiento en buscadores, adquisición paga y optimización de conversión para startups. Atraé, convertí y crecé.",
      intro:
        "Aumentamos tu visibilidad orgánica y de pago para que tu proyecto llegue a las personas correctas. Combinamos SEO técnico, contenido, publicidad y analítica en una estrategia medible orientada a resultados.",
      features: [
        {
          title: "SEO técnico",
          description:
            "Auditoría y corrección de rendimiento, indexación, arquitectura y datos estructurados para que los buscadores te lean perfecto.",
        },
        {
          title: "SEO de contenido",
          description:
            "Estrategia de palabras clave, contenido optimizado y autoridad temática para posicionar términos valiosos de tu nicho.",
        },
        {
          title: "Link building y PR digital",
          description:
            "Enlaces de calidad y menciones en medios relevantes para fortalecer tu autoridad de dominio.",
        },
        {
          title: "Publicidad paga",
          description:
            "Campañas en Google, Meta y redes nativas con presupuestos eficientes y creatividades orientadas a conversión.",
        },
        {
          title: "Analítica y CRO",
          description:
            "Medición, tests A/B y optimización de embudos para convertir más visitantes en clientes.",
        },
        {
          title: "ASO y visibilidad de apps",
          description:
            "Optimización de tus apps en las tiendas para aparecer más y mejor cuando te buscan.",
        },
      ],
      faqs: [
        {
          q: "¿En cuánto tiempo se ven resultados SEO?",
          a: "El SEO es un juego de mediano plazo: los primeros avances suelen verse entre 2 y 4 meses, con crecimiento sostenido a partir de los 6.",
        },
        {
          q: "¿Con qué tipo de proyectos trabajan?",
          a: "Trabajamos con startups, SaaS y empresas en crecimiento de distintas industrias, y adaptamos la estrategia a cada audiencia y mercado.",
        },
        {
          q: "¿Cómo miden los resultados?",
          a: "Con paneles de analítica, reportes periódicos y KPIs claros acordados contigo desde el inicio.",
        },
        {
          q: "¿Hacen publicidad paga además de SEO?",
          a: "Sí, gestionamos campañas de pago y las combinamos con SEO para una estrategia de crecimiento integral.",
        },
      ],
    },
    en: {
      name: "SEO & Growth Marketing",
      tagline:
        "Clear, measurable and sustainable search strategies. We combine technical SEO, content and analytics so the right people find you.",
      seoTitle: "SEO & Growth Marketing for Startups | Cyberia Digitals",
      seoDescription:
        "Search visibility, paid acquisition and conversion optimization for startups. Attract, convert and grow.",
      intro:
        "We grow your organic and paid visibility so your project reaches the right people. We combine technical SEO, content, advertising and analytics into a measurable, results-driven strategy.",
      features: [
        {
          title: "Technical SEO",
          description:
            "Audit and fix performance, indexing, architecture and structured data so search engines read you perfectly.",
        },
        {
          title: "Content SEO",
          description:
            "Keyword strategy, optimized content and topical authority to rank for valuable terms in your niche.",
        },
        {
          title: "Link building & digital PR",
          description:
            "Quality links and mentions in relevant media to strengthen your domain authority.",
        },
        {
          title: "Paid advertising",
          description:
            "Google, Meta and native campaigns with efficient budgets and conversion-focused creatives.",
        },
        {
          title: "Analytics & CRO",
          description:
            "Measurement, A/B testing and funnel optimization to turn more visitors into customers.",
        },
        {
          title: "ASO & app visibility",
          description:
            "App store optimization so your apps appear more and better when people search for them.",
        },
      ],
      faqs: [
        {
          q: "How long until I see SEO results?",
          a: "SEO is a mid-term game: first gains usually appear within 2 to 4 months, with sustained growth from month 6 onward.",
        },
        {
          q: "What kind of projects do you work with?",
          a: "We work with startups, SaaS and growing companies across industries, and adapt the strategy to each audience and market.",
        },
        {
          q: "How do you measure results?",
          a: "With analytics dashboards, periodic reports and clear KPIs agreed with you from the start.",
        },
        {
          q: "Do you run paid ads in addition to SEO?",
          a: "Yes, we manage paid campaigns and combine them with SEO for a holistic growth strategy.",
        },
      ],
    },
  },
  {
    slug: "branding-design",
    icon: Palette,
    es: {
      name: "Branding para Startups",
      tagline:
        "Identidades visuales y verbales sólidas, flexibles y preparadas para crecer. Un branding mínimo viable lanzado lo antes posible que pueda escalar con tu proyecto.",
      seoTitle: "Branding para Startups | Cyberia Digitals",
      seoDescription:
        "Identidad de marca, UI/UX y diseño de sistemas para startups. Diseñamos confianza y diferenciación.",
      intro:
        "Construimos marcas sólidas y experiencias de producto memorables para startups. De la identidad visual al sistema de diseño, creamos una imagen coherente que transmite confianza y te diferencia de la competencia.",
      features: [
        {
          title: "Identidad de marca",
          description:
            "Naming, logo, paleta, tipografía y guía de marca para construir una imagen coherente y profesional.",
        },
        {
          title: "UI/UX de producto",
          description:
            "Diseño de interfaces claras y usables para plataformas, dashboards y apps.",
        },
        {
          title: "Sistemas de diseño",
          description:
            "Componentes y librerías escalables que aceleran el desarrollo y mantienen la consistencia.",
        },
        {
          title: "Pitch decks y presentaciones",
          description:
            "Materiales para inversores y clientes que cuentan tu historia con claridad y contundencia.",
        },
        {
          title: "Motion y animación",
          description:
            "Animaciones de producto y marca que aportan vida y profesionalismo a tus comunicaciones.",
        },
        {
          title: "Materiales de marketing",
          description:
            "Gráficas, banners, merchandising y piezas para campañas y eventos.",
        },
      ],
      faqs: [
        {
          q: "¿Qué incluye una identidad de marca?",
          a: "Naming, logo, paleta de color, tipografía, aplicaciones y una guía de marca con reglas de uso claras.",
        },
        {
          q: "¿Diseñan productos, no solo branding?",
          a: "Sí, también hacemos UI/UX de plataformas, dashboards y apps, así como sistemas de diseño completos.",
        },
        {
          q: "¿Entregan archivos editables?",
          a: "Sí, entregamos todos los archivos fuente y exportaciones listas para cada uso.",
        },
        {
          q: "¿Cuánto tarda un proyecto de branding?",
          a: "Depende del alcance, pero una identidad completa suele tomar entre 2 y 4 semanas.",
        },
      ],
    },
    en: {
      name: "Branding for Startups",
      tagline:
        "Solid, flexible visual and verbal identities ready to grow. A minimum viable brand launched as soon as possible that can scale with your project.",
      seoTitle: "Branding for Startups | Cyberia Digitals",
      seoDescription:
        "Brand identity, UI/UX and design systems for startups. We design trust and differentiation.",
      intro:
        "We build strong brands and memorable product experiences for startups. From visual identity to design systems, we create a coherent image that conveys trust and sets you apart from the competition.",
      features: [
        {
          title: "Brand identity",
          description:
            "Naming, logo, palette, typography and brand guidelines to build a coherent, professional image.",
        },
        {
          title: "Product UI/UX",
          description:
            "Clear, usable interface design for platforms, dashboards and apps.",
        },
        {
          title: "Design systems",
          description:
            "Scalable components and libraries that speed up development and keep consistency.",
        },
        {
          title: "Pitch decks & presentations",
          description:
            "Investor and client materials that tell your story with clarity and impact.",
        },
        {
          title: "Motion & animation",
          description:
            "Product and brand animation that adds life and professionalism to your communications.",
        },
        {
          title: "Marketing assets",
          description:
            "Graphics, banners, merch and pieces for campaigns and events.",
        },
      ],
      faqs: [
        {
          q: "What does a brand identity include?",
          a: "Naming, logo, color palette, typography, applications and a brand guideline with clear usage rules.",
        },
        {
          q: "Do you design products, not just branding?",
          a: "Yes, we also do UI/UX for platforms, dashboards and apps, as well as full design systems.",
        },
        {
          q: "Do you deliver editable files?",
          a: "Yes, we deliver all source files and ready-to-use exports.",
        },
        {
          q: "How long does a branding project take?",
          a: "It depends on scope, but a full identity usually takes between 2 and 4 weeks.",
        },
      ],
    },
  },
  {
    slug: "content-copywriting",
    icon: PenTool,
    es: {
      name: "Content Marketing & Copy",
      tagline:
        "Contenido claro, útil y persuasivo que posiciona, educa y convierte. Escribimos para explicar lo complejo de forma simple y hacer crecer tu marca.",
      seoTitle: "Content Marketing para Startups | Cyberia Digitals",
      seoDescription:
        "Whitepapers, blogs, landing pages y copywriting para startups. Contenido que genera confianza y conversión.",
      intro:
        "Escribimos contenido que posiciona, educa y convierte. Desde whitepapers y blogs hasta landing pages y newsletters, creamos textos claros y persuasivos que explican lo complejo de forma simple y construyen autoridad para tu marca.",
      features: [
        {
          title: "Whitepapers y documentación",
          description:
            "Documentos técnicos y de producto que explican tu propuesta con rigor y claridad.",
        },
        {
          title: "Blogs y artículos SEO",
          description:
            "Contenido optimizado que atrae tráfico, educa a tu audiencia y construye autoridad temática.",
        },
        {
          title: "Landing pages y copy",
          description:
            "Textos orientados a conversión para páginas de producto, campañas y ofertas.",
        },
        {
          title: "Newsletters y email marketing",
          description:
            "Secuencias de email que nutren, retienen y venden a lo largo del tiempo.",
        },
        {
          title: "PR y comunicados",
          description:
            "Gacetillas, notas de prensa y contenido para medios que amplifican tus anuncios.",
        },
        {
          title: "Contenido para redes",
          description:
            "Copys e hilos para X, LinkedIn y otras plataformas que conectan con tu comunidad.",
        },
      ],
      faqs: [
        {
          q: "¿Escriben sobre temas técnicos?",
          a: "Sí, trabajamos con temas técnicos y de nicho complejos y los traducimos a lenguaje claro sin perder rigor.",
        },
        {
          q: "¿El contenido es original?",
          a: "Sí, todo el contenido es original, investigado y escrito a medida para tu marca.",
        },
        {
          q: "¿Optimizan para SEO?",
          a: "Sí, cada pieza se escribe con investigación de palabras clave y buenas prácticas de SEO.",
        },
        {
          q: "¿Pueden mantener un blog de forma continua?",
          a: "Sí, ofrecemos planes de contenido mensuales para mantener un ritmo constante de publicación.",
        },
      ],
    },
    en: {
      name: "Content Marketing & Copywriting",
      tagline:
        "Clear, useful, persuasive content that ranks, educates and converts. We write to explain the complex simply and grow your brand.",
      seoTitle: "Content Marketing & Copywriting for Startups | Cyberia Digitals",
      seoDescription:
        "Whitepapers, blogs, landing pages and copywriting for startups. Content that builds trust and drives conversion.",
      intro:
        "We write content that positions, educates and converts. From whitepapers and blogs to landing pages and newsletters, we create clear, persuasive copy that explains the complex simply and builds authority for your brand.",
      features: [
        {
          title: "Whitepapers & documentation",
          description:
            "Technical and product documents that explain your proposition with rigor and clarity.",
        },
        {
          title: "Blogs & SEO articles",
          description:
            "Optimized content that attracts traffic, educates your audience and builds topical authority.",
        },
        {
          title: "Landing pages & copy",
          description:
            "Conversion-focused copy for product pages, campaigns and offers.",
        },
        {
          title: "Newsletters & email marketing",
          description:
            "Email sequences that nurture, retain and sell over time.",
        },
        {
          title: "PR & press releases",
          description:
            "Press releases and media content that amplify your announcements.",
        },
        {
          title: "Social content",
          description:
            "Copy and threads for X, LinkedIn and other platforms that connect with your community.",
        },
      ],
      faqs: [
        {
          q: "Do you write about technical topics?",
          a: "Yes, we handle complex technical and niche topics and translate them into clear language without losing rigor.",
        },
        {
          q: "Is the content original?",
          a: "Yes, all content is original, researched and written specifically for your brand.",
        },
        {
          q: "Do you optimize for SEO?",
          a: "Yes, every piece is written with keyword research and SEO best practices.",
        },
        {
          q: "Can you maintain a blog on an ongoing basis?",
          a: "Yes, we offer monthly content plans to keep a steady publishing cadence.",
        },
      ],
    },
  },
  {
    slug: "community-social",
    icon: Users,
    es: {
      name: "Comunidad & Redes",
      tagline:
        "Comunidades activas, cercanas y con identidad propia. Estrategia, contenido y conversación para que tu audiencia crezca, participe y defienda tu marca.",
      seoTitle: "Comunidad y Redes para Startups | Cyberia Digitals",
      seoDescription:
        "Gestión de comunidades y redes sociales para startups. Construimos y moderamos comunidades activas y leales.",
      intro:
        "Construimos y gestionamos comunidades activas alrededor de tu proyecto. Estrategia de redes, moderación, contenido y relaciones con tu audiencia para que tu comunidad crezca, participe y defienda tu marca.",
      features: [
        {
          title: "Estrategia de redes sociales",
          description:
            "Plan de contenido, calendario y tono para cada plataforma: X, LinkedIn, Instagram y más.",
        },
        {
          title: "Gestión de comunidades",
          description:
            "Administración de Telegram, Discord y otros canales con moderación y dinámicas de engagement.",
        },
        {
          title: "Moderación y soporte",
          description:
            "Moderación activa, respuestas y prevención de spam y estafas para una comunidad segura.",
        },
        {
          title: "AMAs y eventos",
          description:
            "Organización de sesiones de preguntas, lanzamientos y eventos para tu comunidad.",
        },
        {
          title: "Embajadores y creadores",
          description:
            "Programas de embajadores e influencers que amplifican tu alcance de forma auténtica.",
        },
        {
          title: "Analítica de comunidad",
          description:
            "Medición de crecimiento, engagement y sentimiento para tomar decisiones informadas.",
        },
      ],
      faqs: [
        {
          q: "¿Qué plataformas gestionan?",
          a: "X, LinkedIn, Instagram, Telegram, Discord y Reddit, entre otras, según donde esté tu audiencia.",
        },
        {
          q: "¿Hacen moderación 24/7?",
          a: "Ofrecemos planes de moderación según el volumen y los horarios de tu comunidad, incluyendo cobertura extendida.",
        },
        {
          q: "¿Cómo hacen crecer una comunidad?",
          a: "Con contenido de valor, dinámicas de participación, relaciones con creadores y una moderación que genera confianza.",
        },
        {
          q: "¿Miden el sentimiento de la comunidad?",
          a: "Sí, analizamos engagement, sentimiento y crecimiento para orientar la estrategia.",
        },
      ],
    },
    en: {
      name: "Community & Social",
      tagline:
        "Active, close-knit communities with their own identity. Strategy, content and conversation so your audience grows, engages and champions your brand.",
      seoTitle: "Community & Social for Startups | Cyberia Digitals",
      seoDescription:
        "Community and social media management for startups. We build and moderate active, loyal communities.",
      intro:
        "We build and manage active communities around your project. Social strategy, moderation, content and audience relationships so your community grows, engages and champions your brand.",
      features: [
        {
          title: "Social media strategy",
          description:
            "Content plan, calendar and tone for each platform: X, LinkedIn, Instagram and more.",
        },
        {
          title: "Community management",
          description:
            "Telegram, Discord and other channel management with moderation and engagement dynamics.",
        },
        {
          title: "Moderation & support",
          description:
            "Active moderation, responses and spam/scam prevention for a safe community.",
        },
        {
          title: "AMAs & events",
          description:
            "Organization of Q&A sessions, launches and events for your community.",
        },
        {
          title: "Ambassadors & creators",
          description:
            "Ambassador and influencer programs that amplify your reach authentically.",
        },
        {
          title: "Community analytics",
          description:
            "Growth, engagement and sentiment measurement to make informed decisions.",
        },
      ],
      faqs: [
        {
          q: "Which platforms do you manage?",
          a: "X, LinkedIn, Instagram, Telegram, Discord and Reddit, among others, wherever your audience is.",
        },
        {
          q: "Do you do 24/7 moderation?",
          a: "We offer moderation plans based on your community's volume and hours, including extended coverage.",
        },
        {
          q: "How do you grow a community?",
          a: "With valuable content, engagement dynamics, creator relationships and moderation that builds trust.",
        },
        {
          q: "Do you measure community sentiment?",
          a: "Yes, we analyze engagement, sentiment and growth to guide strategy.",
        },
      ],
    },
  },
  {
    slug: "paid-ads",
    icon: Megaphone,
    es: {
      name: "Publicidad",
      tagline:
        "Campañas pagas efectivas, creativas y medibles. Planificamos, lanzamos y optimizamos en Google, Meta, TikTok y LinkedIn para que cada peso invertido rinda.",
      seoTitle: "Publicidad para Startups | Cyberia Digitals",
      seoDescription:
        "Campañas de publicidad paga en Google, Meta, TikTok y más para startups. Ads que atraen, convierten y escalan.",
      intro:
        "Planificamos, lanzamos y optimizamos campañas de publicidad paga en Google, Meta, TikTok, LinkedIn y otras plataformas. Combinamos creatividad, segmentación y medición para que cada peso invertido se traduzca en resultados.",
      features: [
        {
          title: "Google Ads",
          description:
            "Campañas de búsqueda y display para captar demanda con intención real de compra.",
        },
        {
          title: "Meta Ads",
          description:
            "Publicidad en Facebook e Instagram para llegar a tu audiencia con formatos que convierten.",
        },
        {
          title: "TikTok & video ads",
          description:
            "Campañas de video corto para generar reconocimiento, tráfico y descargas.",
        },
        {
          title: "Retargeting",
          description:
            "Recuperá a los visitantes que no convirtieron con anuncios de seguimiento.",
        },
        {
          title: "Creatividad publicitaria",
          description:
            "Copys, guiones y piezas visuales diseñados para detener el scroll y convertir.",
        },
        {
          title: "Medición y optimización",
          description:
            "Tracking, tests A/B y ajuste continuo para mejorar el retorno de la inversión.",
        },
      ],
      faqs: [
        {
          q: "¿En qué plataformas hacen publicidad?",
          a: "Google Ads, Meta (Facebook e Instagram), TikTok, LinkedIn y YouTube, según dónde esté tu audiencia y tus objetivos.",
        },
        {
          q: "¿Cuánto presupuesto necesito?",
          a: "Depende del mercado y los objetivos, pero podemos arrancar con presupuestos acotados y escalar a medida que se validan los resultados.",
        },
        {
          q: "¿Cómo miden los resultados?",
          a: "Con tracking de conversiones, paneles de métricas y reportes periódicos atados a KPIs claros acordados desde el inicio.",
        },
        {
          q: "¿Hacen las creatividades?",
          a: "Sí, producimos copys, guiones y piezas visuales para cada campaña, alineadas a tu marca.",
        },
      ],
    },
    en: {
      name: "Paid Advertising",
      tagline:
        "Effective, creative, measurable paid campaigns. We plan, launch and optimize on Google, Meta, TikTok and LinkedIn so every dollar invested performs.",
      seoTitle: "Paid Advertising for Startups | Cyberia Digitals",
      seoDescription:
        "Paid advertising campaigns on Google, Meta, TikTok and more for startups. Ads that attract, convert and scale.",
      intro:
        "We plan, launch and optimize paid advertising campaigns on Google, Meta, TikTok, LinkedIn and other platforms. We combine creative, targeting and measurement so every dollar invested turns into results.",
      features: [
        {
          title: "Google Ads",
          description:
            "Search and display campaigns to capture demand with real purchase intent.",
        },
        {
          title: "Meta Ads",
          description:
            "Facebook and Instagram ads to reach your audience with formats that convert.",
        },
        {
          title: "TikTok & video ads",
          description:
            "Short-form video campaigns to drive awareness, traffic and downloads.",
        },
        {
          title: "Retargeting",
          description:
            "Win back visitors who didn't convert with follow-up ads.",
        },
        {
          title: "Ad creative",
          description:
            "Copy, scripts and visuals designed to stop the scroll and convert.",
        },
        {
          title: "Measurement & optimization",
          description:
            "Tracking, A/B tests and continuous adjustment to improve return on investment.",
        },
      ],
      faqs: [
        {
          q: "Which platforms do you advertise on?",
          a: "Google Ads, Meta (Facebook and Instagram), TikTok, LinkedIn and YouTube, depending on where your audience is and your goals.",
        },
        {
          q: "How much budget do I need?",
          a: "It depends on the market and goals, but we can start with modest budgets and scale as results are validated.",
        },
        {
          q: "How do you measure results?",
          a: "With conversion tracking, metric dashboards and periodic reports tied to clear KPIs agreed from the start.",
        },
        {
          q: "Do you create the ad creatives?",
          a: "Yes, we produce copy, scripts and visuals for every campaign, aligned to your brand.",
        },
      ],
    },
  },
  {
    slug: "ofimatica-domotica",
    icon: MonitorSmartphone,
    es: {
      name: "Ofimática y Domótica",
      tagline:
        "Soporte IT integral y espacios inteligentes, simples y confiables. Cubrimos hardware, software, Google Workspace, bases de datos y domótica para que tu oficina funcione sin fricción.",
      seoTitle: "Ofimática y Domótica | Cyberia Digitals",
      seoDescription:
        "Soporte IT de hardware y software, Google Workspace, bases de datos, capacitación, archivos en la nube y domótica para tu negocio u oficina.",
      intro:
        "Soporte IT integral y soluciones de domótica para tu negocio u oficina. Cubrimos hardware y software, comunicación interna, bases de datos, Google Workspace, archivos en la nube y espacios inteligentes con Internet of Things.",
      features: [
        {
          title: "Soporte IT de hardware y software",
          description:
            "Soporte IT de hardware y software para tu negocio u oficina.",
        },
        {
          title: "Comunicación y procesos",
          description:
            "Optimización de la comunicación interna y los procesos de trabajo.",
        },
        {
          title: "Bases de datos",
          description: "Manejo y soporte de bases de datos.",
        },
        {
          title: "Capacitación del personal",
          description:
            "Capacitación del personal en software y mejores prácticas de seguridad.",
        },
        {
          title: "Google Workspace",
          description:
            "Configuración de Google Workspace e integración full de tu equipo.",
        },
        {
          title: "Archivos internos en la nube",
          description: "Sincronización de archivos internos en la nube.",
        },
        {
          title: "Oficina y hogar inteligentes",
          description:
            "Oficina y hogar inteligentes con implementación de Internet of Things.",
        },
      ],
      faqs: [
        {
          q: "¿Qué incluye el soporte IT?",
          a: "Soporte de hardware y software, configuración de Google Workspace, manejo de bases de datos, capacitación del personal y sincronización de archivos en la nube.",
        },
        {
          q: "¿Qué es la domótica que implementan?",
          a: "Son soluciones de Internet of Things para oficinas y hogares inteligentes: automatización de luces, climatización, accesos y otras tareas del día a día.",
        },
        {
          q: "¿Trabajan con el equipamiento que ya tengo?",
          a: "Sí. Podemos optimizar y dar soporte a tu infraestructura actual o configurar todo desde cero.",
        },
      ],
    },
    en: {
      name: "Office IT & Home Automation",
      tagline:
        "Complete IT support and smart spaces that are simple and reliable. We cover hardware, software, Google Workspace, databases and home automation so your office runs without friction.",
      seoTitle: "Office IT & Home Automation | Cyberia Digitals",
      seoDescription:
        "IT support for hardware and software, Google Workspace, databases, training, cloud files and home automation for your business or office.",
      intro:
        "Comprehensive IT support and home automation solutions for your business or office. We cover hardware and software, internal communication, databases, Google Workspace, cloud files and smart spaces with Internet of Things.",
      features: [
        {
          title: "Hardware & software IT support",
          description:
            "IT support for hardware and software for your business or office.",
        },
        {
          title: "Communication & processes",
          description: "Optimizing internal communication and work processes.",
        },
        {
          title: "Databases",
          description: "Database management and support.",
        },
        {
          title: "Staff training",
          description:
            "Staff training in software and security best practices.",
        },
        {
          title: "Google Workspace",
          description:
            "Google Workspace setup and full integration for your team.",
        },
        {
          title: "Internal cloud files",
          description: "Sync internal files in the cloud.",
        },
        {
          title: "Smart office & home",
          description:
            "Smart office and home with Internet of Things implementation.",
        },
      ],
      faqs: [
        {
          q: "What does IT support include?",
          a: "Hardware and software support, Google Workspace setup, database management, staff training and cloud file syncing.",
        },
        {
          q: "What kind of home automation do you implement?",
          a: "Internet of Things solutions for smart offices and homes: automation of lights, climate, access and other daily tasks.",
        },
        {
          q: "Do you work with our existing equipment?",
          a: "Yes. We can optimize and support your current infrastructure or set everything up from scratch.",
        },
      ],
    },
  },
  {
    slug: "desarrollo-a-la-carte",
    icon: Puzzle,
    es: {
      name: "Desarrollo a la carte",
      tagline:
        "Sistemas a medida que agilizan y ordenan tus procesos. Desde chatbots con IA y ticketeras online hasta gestión de stock, turnos, restaurantes y payroll.",
      seoTitle: "Desarrollo a la carte | Cyberia Digitals",
      seoDescription:
        "Chatbots AI, ticketera online, sistemas para restaurantes, gestión de stock, turnos y más. Desarrollo a medida para agilizar y optimizar tus procesos.",
      intro:
        "Cualquier sistema necesario para agilizar y optimizar tus procesos. Desde chatbots AI y ticketeras online hasta sistemas de gestión para restaurantes, stock, turnos y payroll.",
      features: [
        {
          title: "Chatbots AI",
          description:
            "Chatbot AI en tu web o plataformas como Instagram, WhatsApp o Facebook.",
        },
        {
          title: "Ticketera online",
          description: "Ticketera online para eventos, con integración NFT.",
        },
        {
          title: "Customer Relations Manager",
          description: "Customer Relations Manager único para tu negocio.",
        },
        {
          title: "Sistemas para gastronomía",
          description:
            "Sistemas para restaurantes y gastronomía: carta QR, mesas y apps de delivery.",
        },
        {
          title: "Stock y logística",
          description: "Gestión de stock, inventario, logística y transporte.",
        },
        {
          title: "Turnos y agenda",
          description:
            "Calendario, turnera y agenda de pacientes o clientes automática.",
        },
        {
          title: "Payroll e ingresos/egresos",
          description:
            "Integración con sistemas de payroll, ingresos y egresos de dinero.",
        },
        {
          title: "A medida",
          description:
            "Cualquier sistema necesario para agilizar y optimizar tus procesos.",
        },
      ],
      faqs: [
        {
          q: "¿Qué tipo de sistemas desarrollan?",
          a: "Chatbots AI, ticketeras online, sistemas para restaurantes y gastronomía, gestión de stock y logística, turnos y agendas, payroll y cualquier sistema a medida que tu negocio necesite.",
        },
        {
          q: "¿Se integran con plataformas como Instagram o WhatsApp?",
          a: "Sí. Desarrollamos chatbots AI para tu web y plataformas como Instagram, WhatsApp o Facebook.",
        },
        {
          q: "¿Pueden integrarlo con mis sistemas actuales?",
          a: "Sí. Integramos con sistemas de payroll, ingresos y egresos, y otras herramientas que ya uses.",
        },
      ],
    },
    en: {
      name: "Custom Development (à la carte)",
      tagline:
        "Custom systems that streamline and organize your processes. From AI chatbots and online ticketing to stock, appointments, restaurant and payroll management.",
      seoTitle: "Custom Development | Cyberia Digitals",
      seoDescription:
        "AI chatbots, online ticketing, restaurant systems, stock management, appointments and more. Custom development to streamline and optimize your processes.",
      intro:
        "Whatever system you need to streamline and optimize your processes. From AI chatbots and online ticketing to management systems for restaurants, stock, appointments and payroll.",
      features: [
        {
          title: "AI chatbots",
          description:
            "AI chatbot on your website or platforms like Instagram, WhatsApp or Facebook.",
        },
        {
          title: "Online ticketing",
          description: "Online ticketing for events, with NFT integration.",
        },
        {
          title: "Customer Relations Manager",
          description: "A single Customer Relations Manager for your business.",
        },
        {
          title: "Restaurant systems",
          description:
            "Systems for restaurants and food service: QR menu, tables and delivery apps.",
        },
        {
          title: "Stock & logistics",
          description:
            "Stock, inventory, logistics and transport management.",
        },
        {
          title: "Appointments & calendar",
          description:
            "Automatic calendar, booking and patient or client scheduling.",
        },
        {
          title: "Payroll & cash flow",
          description:
            "Integration with payroll, income and expense systems.",
        },
        {
          title: "Made to measure",
          description:
            "Any system needed to streamline and optimize your processes.",
        },
      ],
      faqs: [
        {
          q: "What kind of systems do you build?",
          a: "AI chatbots, online ticketing, restaurant and food service systems, stock and logistics management, appointments and schedules, payroll and any custom system your business needs.",
        },
        {
          q: "Do you integrate with platforms like Instagram or WhatsApp?",
          a: "Yes. We build AI chatbots for your website and platforms like Instagram, WhatsApp or Facebook.",
        },
        {
          q: "Can you integrate with my current systems?",
          a: "Yes. We integrate with payroll, income and expense systems and other tools you already use.",
        },
      ],
    },
  },
  {
    slug: "produccion-multimedia",
    icon: Video,
    es: {
      name: "Producción Multimedia",
      tagline:
        "Pensamos, guionamos, diseñamos, filmamos, editamos y publicamos. El formato que necesites con calidad que funciona.",
      seoTitle: "Producción Multimedia | Cyberia Digitals",
      seoDescription:
        "Videos HD, fotografía profesional, diseño gráfico, animación 2D y 3D, impresión 3D, press kits, copywriting y producción de podcast o streaming.",
      intro:
        "Producimos contenido multimedia de punta a punta: video, fotografía, diseño, animación, impresión 3D, copywriting y podcast. El formato que necesites, con calidad que funciona.",
      features: [
        {
          title: "Videos HD",
          description: "Videos HD: producimos, guionamos, filmamos y editamos.",
        },
        {
          title: "Fotografía profesional",
          description:
            "Fotografía profesional de moda, producto, bienes raíces y más.",
        },
        {
          title: "Diseño gráfico e ilustración",
          description: "Diseño gráfico e ilustraciones digitales.",
        },
        {
          title: "Animación 2D y 3D",
          description: "Diseño y animación 2D y 3D.",
        },
        {
          title: "Impresión 3D",
          description:
            "Diseño e impresión 3D de merchandising y herramientas especiales para tu industria o necesidades personales.",
        },
        {
          title: "Press Kit y Media Kit",
          description: "Press Kit, Media Kit y gacetillas de prensa.",
        },
        {
          title: "Copywriting",
          description:
            "Copywriting de blog, landing page, redes sociales y e-mail.",
        },
        {
          title: "Whitepapers y e-books",
          description:
            "Whitepapers, manuales internos, guías y e-books en PDF.",
        },
        {
          title: "Podcast y streaming",
          description: "Producción de podcast o streaming.",
        },
      ],
      faqs: [
        {
          q: "¿Qué formatos producen?",
          a: "Video HD, fotografía profesional, diseño gráfico, animación 2D y 3D, impresión 3D, press kits, copywriting, whitepapers y podcast o streaming.",
        },
        {
          q: "¿Incluye guion, filmación y edición?",
          a: "Sí. Producimos, guionamos, filmamos y editamos tus videos HD.",
        },
        {
          q: "¿También hacen copywriting y whitepapers?",
          a: "Sí. Hacemos copywriting de blog, landing page, redes sociales y e-mail, además de whitepapers, manuales internos, guías y e-books en PDF.",
        },
      ],
    },
    en: {
      name: "Multimedia Production",
      tagline:
        "We think, script, design, film, edit and publish. The format you need with quality that works.",
      seoTitle: "Multimedia Production | Cyberia Digitals",
      seoDescription:
        "HD videos, professional photography, graphic design, 2D and 3D animation, 3D printing, press kits, copywriting and podcast or streaming production.",
      intro:
        "We produce end-to-end multimedia content: video, photography, design, animation, 3D printing, copywriting and podcast. Whatever format you need, with quality that works.",
      features: [
        {
          title: "HD videos",
          description: "HD videos: we produce, script, shoot and edit.",
        },
        {
          title: "Professional photography",
          description:
            "Professional photography for fashion, products, real estate and more.",
        },
        {
          title: "Graphic design & illustration",
          description: "Graphic design and digital illustrations.",
        },
        {
          title: "2D & 3D animation",
          description: "2D and 3D design and animation.",
        },
        {
          title: "3D printing",
          description:
            "3D design and printing of merch and special tools for your industry or personal needs.",
        },
        {
          title: "Press Kit & Media Kit",
          description: "Press Kit, Media Kit and press releases.",
        },
        {
          title: "Copywriting",
          description:
            "Copywriting for blogs, landing pages, social media and email.",
        },
        {
          title: "Whitepapers & e-books",
          description:
            "Whitepapers, internal manuals, guides and PDF e-books.",
        },
        {
          title: "Podcast & streaming",
          description: "Podcast or streaming production.",
        },
      ],
      faqs: [
        {
          q: "What formats do you produce?",
          a: "HD video, professional photography, graphic design, 2D and 3D animation, 3D printing, press kits, copywriting, whitepapers and podcast or streaming.",
        },
        {
          q: "Do you handle scripting, filming and editing?",
          a: "Yes. We produce, script, shoot and edit your HD videos.",
        },
        {
          q: "Do you also do copywriting and whitepapers?",
          a: "Yes. We do copywriting for blogs, landing pages, social media and email, plus whitepapers, internal manuals, guides and PDF e-books.",
        },
      ],
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
