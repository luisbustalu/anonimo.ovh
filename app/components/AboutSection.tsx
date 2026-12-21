import Image from "next/image";
import { skills } from "./data";

export const AboutSection = () => (
    <section
        id="about"
        className="flex scroll-mt-6 flex-wrap items-start gap-x-14 gap-y-10 border-t border-neutral-800 py-16"
    >
        <Image
            alt="Luis Bustamante"
            src="/portrait.jpg"
            width={440}
            height={440}
            className="h-[220px] w-[220px] border border-neutral-700 object-cover contrast-105 grayscale"
        />
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-4 text-neutral-300">
            <h2 className="font-mono text-sm font-medium text-yellow-300">$ cat about.md</h2>
            <p>
                I am a Venezuelan industrial engineer and backend developer. I started young,
                modding multiplayer games and writing my first scripts in Pawn.
            </p>
            <p>
                I graduated in Industrial Engineering from Rafael Belloso Chacín University in 2016
                and spent four years in the oil industry, learning new languages and stacks on the
                side. In 2020 the pandemic pushed me toward freelancing, where I worked with around
                30 international clients on small to mid-sized PHP, Python and JavaScript projects.
            </p>
            <p>
                Today I work full time at eresmarketing, and I build CatalogoVE and a few open
                source projects in my free time.
            </p>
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
