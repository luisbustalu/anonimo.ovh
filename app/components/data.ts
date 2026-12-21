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
        text: "eresmarketing: a platform that sends real estate agencies filtered leads from owners who want to sell",
    },
    { kind: "hobby", text: "CatalogoVE: my personal side project" },
    {
        kind: "hobby",
        text: "Proyecto Mila launcher: signed self-updates and player customizations",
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
        label: "personal · in progress",
        description: "A personal project I build in my free time.",
    },
    {
        name: "Proyecto Mila",
        label: "hobby",
        description:
            "A Multi Theft Auto: San Andreas community server I build for in my free time: a desktop launcher for Windows and Linux that pins the game build and updates itself, the forum, and Discord bots.",
        stack: "tauri · rust · typescript · php",
        href: "https://proyectomila.net",
    },
    {
        name: "Airtek TV for webOS",
        label: "open source",
        description:
            "Unofficial LG TV app to watch Airtek TV channels: a channel guide driven entirely by the remote, with live HLS playback.",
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
    "Rust",
    "Java",
    "Git",
];
