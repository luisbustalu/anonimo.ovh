export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "lang";

export const isLocale = (value: string | undefined): value is Locale =>
    locales.includes(value as Locale);

export const links = {
    email: "mailto:luis@anonimo.ovh",
    github: "https://github.com/luisbustalu",
    linkedin: "https://linkedin.com/in/luisbustalu",
    fiverr: "https://fiverr.com/luisbustalu",
};

export const skills = ["Python", "PHP", "JavaScript", "TypeScript", "React", "Next.js", "Java", "Git"];

export type Project = {
    name: string;
    label: string;
    description: string;
    stack?: string;
    href?: string;
};

export type Dictionary = {
    meta: { title: string; description: string };
    nav: { now: string; projects: string; about: string; contact: string; language: string };
    hero: { intro: string; email: string };
    now: { caption: string; entries: { kind: string; main: boolean; text: string }[] };
    projects: {
        featured: { name: string; label: string; description: string; stack: string; href: string };
        list: Project[];
        open: string;
        openLabel: string;
    };
    about: { photoAlt: string; paragraphs: string[] };
    footer: { subject: string; source: string };
};

const eresHref = "https://eresmarketing.com";
const catalogoHref = "https://catalogove.com";
const airtekHref = "https://github.com/luisbustalu/AirtekTV-webOS";
const zonePvpHref = "https://github.com/luisbustalu/Hytale-ZonePVP";

export const dictionaries: Record<Locale, Dictionary> = {
    en: {
        meta: {
            title: "Luis Bustamante - anonimo.ovh",
            description: "Luis Bustamante's professional portfolio",
        },
        nav: {
            now: "now",
            projects: "projects",
            about: "about",
            contact: "contact",
            language: "Language",
        },
        hero: {
            intro: "Industrial engineer who taught himself to build software. Backend developer in PHP, Python and JavaScript, now building the lead system and CRM that real estate agencies use at eresmarketing.",
            email: "email me",
        },
        now: {
            caption: "What is on my desk these days.",
            entries: [
                {
                    kind: "job",
                    main: true,
                    text: "eresmarketing: the system that filters and assigns leads to real estate agencies, and the CRM their agents work in",
                },
                {
                    kind: "hobby",
                    main: false,
                    text: "CatalogoVE: a catalog builder for Venezuelan businesses, with bolívar prices that update daily",
                },
            ],
        },
        projects: {
            featured: {
                name: "eresmarketing",
                label: "full-time · now",
                description:
                    "My full-time job. eresmarketing runs lead-generation campaigns for real estate agencies and manages them end to end. I work on the system behind them: every lead is filtered before it is assigned to an agency, which raises the quality of what each agency receives, and agents manage their leads from a CRM built to be comfortable to work in.",
                stack: "lead generation · crm · real estate",
                href: eresHref,
            },
            list: [
                {
                    name: "CatalogoVE",
                    label: "personal project",
                    description:
                        "A catalog builder for small and medium businesses in Venezuela. You set your prices in dollars or euros and the bolívar price updates itself every day, or you set the exchange rate that fits how your business works. It is fully cloud hosted, and each client gets a panel to edit almost everything: business details, products, categories and images.",
                    href: catalogoHref,
                },
                {
                    name: "Airtek TV for webOS",
                    label: "open source",
                    description:
                        "Airtek is a Venezuelan internet and TV provider with no app for LG TVs, which is what sits in my living room. I reverse engineered how their web app works, built a webOS app for my own TV, and open sourced it.",
                    stack: "javascript · webos · hls",
                    href: airtekHref,
                },
                {
                    name: "Hytale ZonePVP",
                    label: "open source",
                    description:
                        "A Hytale server plugin that switches player combat on and off by region, with live notifications in four languages.",
                    stack: "java · game modding",
                    href: zonePvpHref,
                },
            ],
            open: "open",
            openLabel: "Open",
        },
        about: {
            photoAlt: "Luis Bustamante",
            paragraphs: [
                "I am a Venezuelan industrial engineer and backend developer. I started young, modding multiplayer games and writing my first scripts in Pawn.",
                "I graduated in Industrial Engineering from Rafael Belloso Chacín University in 2016 and spent four years in the oil industry, learning new languages and stacks on the side. In 2020 the pandemic pushed me toward freelancing, where I worked with around 30 international clients on small to mid-sized PHP, Python and JavaScript projects.",
                "Today I work full time at eresmarketing, and I build CatalogoVE and a few open source projects in my free time.",
            ],
        },
        footer: { subject: "hello", source: "source" },
    },
    es: {
        meta: {
            title: "Luis Bustamante - anonimo.ovh",
            description: "Portafolio profesional de Luis Bustamante",
        },
        nav: {
            now: "ahora",
            projects: "proyectos",
            about: "sobre mí",
            contact: "contacto",
            language: "Idioma",
        },
        hero: {
            intro: "Ingeniero industrial que aprendió a programar por su cuenta. Desarrollador backend en PHP, Python y JavaScript, ahora construyendo el sistema de leads y el CRM que usan las agencias inmobiliarias en eresmarketing.",
            email: "escríbeme",
        },
        now: {
            caption: "En lo que estoy trabajando estos días.",
            entries: [
                {
                    kind: "trabajo",
                    main: true,
                    text: "eresmarketing: el sistema que filtra y asigna leads a agencias inmobiliarias, y el CRM donde trabajan sus agentes",
                },
                {
                    kind: "hobby",
                    main: false,
                    text: "CatalogoVE: un creador de catálogos para negocios venezolanos, con precios en bolívares que se actualizan a diario",
                },
            ],
        },
        projects: {
            featured: {
                name: "eresmarketing",
                label: "tiempo completo · ahora",
                description:
                    "Mi trabajo a tiempo completo. eresmarketing crea campañas de generación de leads para agencias inmobiliarias y las gestiona de principio a fin. Yo trabajo en el sistema que hay detrás: cada lead se filtra antes de asignarse a una agencia, lo que mejora la calidad de lo que recibe cada una, y los agentes gestionan sus leads desde un CRM pensado para trabajar con comodidad.",
                stack: "generación de leads · crm · inmobiliaria",
                href: eresHref,
            },
            list: [
                {
                    name: "CatalogoVE",
                    label: "proyecto personal",
                    description:
                        "Un creador de catálogos para pequeñas y medianas empresas en Venezuela. Pones tus precios en dólares o euros y el precio en bolívares se actualiza solo cada día, o fijas la tasa de cambio que mejor se adapte a tu negocio. Está alojado por completo en la nube, y cada cliente tiene un panel para editar casi todo: datos del negocio, productos, categorías e imágenes.",
                    href: catalogoHref,
                },
                {
                    name: "Airtek TV para webOS",
                    label: "código abierto",
                    description:
                        "Airtek es un proveedor venezolano de internet y televisión que no tenía app para televisores LG, que es el que tengo en mi sala. Hice ingeniería inversa de su aplicación web, creé una app de webOS para mi televisor y la publiqué como código abierto.",
                    stack: "javascript · webos · hls",
                    href: airtekHref,
                },
                {
                    name: "Hytale ZonePVP",
                    label: "código abierto",
                    description:
                        "Un plugin para servidores de Hytale que activa y desactiva el combate entre jugadores según la región, con notificaciones en vivo en cuatro idiomas.",
                    stack: "java · modding de juegos",
                    href: zonePvpHref,
                },
            ],
            open: "abrir",
            openLabel: "Abrir",
        },
        about: {
            photoAlt: "Luis Bustamante",
            paragraphs: [
                "Soy un ingeniero industrial venezolano y desarrollador backend. Empecé joven, haciendo mods para juegos multijugador y escribiendo mis primeros scripts en Pawn.",
                "Me gradué de Ingeniería Industrial en la Universidad Rafael Belloso Chacín en 2016 y pasé cuatro años en la industria petrolera, aprendiendo nuevos lenguajes y tecnologías en mi tiempo libre. En 2020 la pandemia me llevó al trabajo freelance, donde colaboré con unos 30 clientes internacionales en proyectos pequeños y medianos de PHP, Python y JavaScript.",
                "Hoy trabajo a tiempo completo en eresmarketing, y en mi tiempo libre construyo CatalogoVE y algunos proyectos de código abierto.",
            ],
        },
        footer: { subject: "hola", source: "código" },
    },
};
