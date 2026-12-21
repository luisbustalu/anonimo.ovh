import { links } from "./data";

const secondary = [
    { label: "github", href: links.github },
    { label: "linkedin", href: links.linkedin },
    { label: "fiverr", href: links.fiverr },
];

export const HeroSection = () => (
    <header id="top" className="flex animate-fade flex-col gap-7 pb-20 pt-16 sm:pb-24 sm:pt-24">
        <div className="font-mono text-sm text-neutral-400">$ whoami</div>
        <h1 className="font-mono text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            Luis
            <br />
            <span className="bg-yellow-300 px-[0.12em] text-neutral-950">Bustamante</span>
        </h1>
        <p className="max-w-[620px] text-xl leading-normal text-neutral-300">
            Industrial engineer who taught himself to build software. Backend developer in PHP,
            Python and JavaScript, now building the lead system and CRM that real estate
            agencies use at eresmarketing.
        </p>
        <div className="flex flex-wrap gap-3 font-mono text-sm">
            <a
                href={links.email}
                className="bg-yellow-300 px-5 py-3 font-bold text-neutral-950 hover:bg-yellow-200"
            >
                email me
            </a>
            {secondary.map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-neutral-700 px-5 py-3 hover:border-yellow-300 hover:text-yellow-300"
                >
                    {link.label}
                </a>
            ))}
        </div>
    </header>
);
