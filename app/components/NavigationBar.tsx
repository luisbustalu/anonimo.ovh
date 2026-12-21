import { Dictionary, Locale, locales } from "../i18n";

const sections = ["now", "projects", "about", "contact"] as const;

export const NavigationBar = ({ locale, t }: { locale: Locale; t: Dictionary["nav"] }) => (
    <nav className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 py-7 font-mono text-sm">
        <a href="#top" className="font-bold text-yellow-300">
            luis@anonimo.ovh:~$
        </a>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {sections.map((section) => (
                <a key={section} href={`#${section}`} className="py-2.5 hover:text-yellow-300">
                    {t[section]}
                </a>
            ))}
            {/* Plain links, not next/link: a prefetch would hit the middleware and
                overwrite the remembered language. */}
            <div role="group" aria-label={t.language} className="flex border border-neutral-700">
                {locales.map((code) => (
                    <a
                        key={code}
                        href={`/${code}`}
                        hrefLang={code}
                        lang={code}
                        aria-current={code === locale ? "true" : undefined}
                        className={`px-3 py-2.5 ${
                            code === locale
                                ? "bg-yellow-300 font-bold text-neutral-950"
                                : "hover:text-yellow-300"
                        }`}
                    >
                        {code}
                    </a>
                ))}
            </div>
        </div>
    </nav>
);
