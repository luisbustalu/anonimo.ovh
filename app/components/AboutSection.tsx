import Image from "next/image";
import { Dictionary, skills } from "../i18n";

export const AboutSection = ({ t }: { t: Dictionary["about"] }) => (
    <section
        id="about"
        className="flex scroll-mt-6 flex-wrap items-start gap-x-14 gap-y-10 border-t border-neutral-800 py-16"
    >
        <Image
            alt={t.photoAlt}
            src="/portrait.jpg"
            width={440}
            height={440}
            className="h-[220px] w-[220px] border border-neutral-700 object-cover contrast-105 grayscale"
        />
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-4 text-neutral-300">
            <h2 className="font-mono text-sm font-medium text-yellow-300">$ cat about.md</h2>
            {t.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="mt-2 flex flex-wrap gap-2 font-mono text-[13px] text-neutral-100">
                {skills.map((skill) => (
                    <li key={skill} className="border border-neutral-700 px-3 py-1.5">
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
