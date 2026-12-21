export const links = {
    email: "mailto:luis@anonimo.ovh",
    github: "https://github.com/luisbustalu",
    linkedin: "https://linkedin.com/in/luisbustalu",
    fiverr: "https://fiverr.com/luisbustalu",
};

export type NowEntry = { kind: "job" | "hobby"; text: string };

export const now: NowEntry[] = [
    {
        kind: "job",
        text: "eresmarketing: the system that filters and assigns leads to real estate agencies, and the CRM their agents work in",
    },
    {
        kind: "hobby",
        text: "CatalogoVE: a catalog builder for Venezuelan businesses, with bolívar prices that update daily",
    },
];

export type Project = {
    name: string;
    label: string;
    description: string;
    stack?: string;
    href?: string;
};

export const projects: Project[] = [
    {
        name: "CatalogoVE",
        label: "personal project",
        description:
            "A catalog builder for small and medium businesses in Venezuela. You set your prices in dollars or euros and the bolívar price updates itself every day, or you set the exchange rate that fits how your business works. It is fully cloud hosted, and each client gets a panel to edit almost everything: business details, products, categories and images.",
    },
    {
        name: "Airtek TV for webOS",
        label: "open source",
        description:
            "Airtek is a Venezuelan internet and TV provider with no app for LG TVs, which is what sits in my living room. I reverse engineered how their web app works, built a webOS app for my own TV, and open sourced it.",
        stack: "javascript · webos · hls",
        href: "https://github.com/luisbustalu/AirtekTV-webOS",
    },
    {
        name: "Hytale ZonePVP",
        label: "open source",
        description:
            "A Hytale server plugin that switches player combat on and off by region, with live notifications in four languages.",
        stack: "java · game modding",
        href: "https://github.com/luisbustalu/Hytale-ZonePVP",
    },
];

export const skills = [
    "Python",
    "PHP",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Java",
    "Git",
];
