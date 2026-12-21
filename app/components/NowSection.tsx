import { Dictionary } from "../i18n";

export const NowSection = ({ t }: { t: Dictionary["now"] }) => (
    <section id="now" className="scroll-mt-6 border-t border-neutral-800 py-16">
        <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="min-w-[200px] flex-1">
                <h2 className="font-mono text-sm font-medium text-yellow-300">$ tail -f now.log</h2>
                <p className="mt-3 text-sm text-neutral-400">{t.caption}</p>
            </div>
            <ul className="min-w-0 flex-[999_1_520px] font-mono text-[15px]">
                {t.entries.map((entry) => (
                    <li
                        key={entry.text}
                        className="flex flex-wrap gap-x-5 gap-y-1 border-b border-dashed border-neutral-700 py-4 last:border-b-0"
                    >
                        <span
                            className={`w-[72px] ${entry.main ? "text-yellow-300" : "text-sky-300"}`}
                        >
                            {entry.kind}
                        </span>
                        <span className="min-w-0 flex-[1_1_300px]">{entry.text}</span>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
