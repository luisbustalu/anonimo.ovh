import { Dictionary, links } from "../i18n";

export const Footer = ({ t }: { t: Dictionary["footer"] }) => (
    <footer id="contact" className="flex flex-col gap-6 border-t border-neutral-800 pb-14 pt-[72px]">
        <div className="font-mono text-sm text-neutral-400">$ mail -s &quot;{t.subject}&quot;</div>
        <a
            href={links.email}
            className="break-all font-mono text-[clamp(1.6rem,5vw,3.25rem)] font-bold tracking-tight text-yellow-300 hover:text-yellow-200"
        >
            luis@anonimo.ovh
        </a>
        <div className="mt-8 flex flex-wrap justify-between gap-x-7 gap-y-2 font-mono text-[13px] text-neutral-400">
            <span>© {new Date().getFullYear()} Luis Bustamante</span>
            <a
                href="https://github.com/luisbustalu/anonimo.ovh"
                target="_blank"
                rel="noreferrer"
                className="hover:text-yellow-300"
            >
                {t.source}
            </a>
        </div>
    </footer>
);
