import { projects } from "./data";

export const ProjectsSection = () => (
    <section id="projects" className="flex scroll-mt-6 flex-col gap-8 border-t border-neutral-800 py-16">
        <h2 className="font-mono text-sm font-medium text-yellow-300">$ ls projects/</h2>

        <article className="flex flex-col gap-5 border border-yellow-300 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="font-mono text-3xl font-bold tracking-tight">eresmarketing</h3>
                <span className="font-mono text-[13px] text-yellow-300">full-time · now</span>
            </div>
            <p className="max-w-[720px] text-neutral-300">
                My full-time job. eresmarketing runs lead-generation campaigns for real estate
                agencies and manages them end to end. I work on the system behind them: every lead
                is filtered before it is assigned to an agency, which raises the quality of what
                each agency receives, and agents manage their leads from a CRM built to be
                comfortable to work in.
            </p>
            <div className="font-mono text-xs text-neutral-400">lead generation · crm · real estate</div>
        </article>

        <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
                <article
                    key={project.name}
                    className={`flex flex-col gap-3 border border-neutral-700 p-7 ${index === 0 ? "md:col-span-2" : ""}`}
                >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-mono text-[22px] font-bold">{project.name}</h3>
                        <span className="font-mono text-[13px] text-neutral-400">{project.label}</span>
                    </div>
                    <p className="max-w-[720px] text-neutral-300">{project.description}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 font-mono text-xs text-neutral-400">
                        <span>{project.stack}</span>
                        {project.href && (
                            <a
                                href={project.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open ${project.name}`}
                                className="py-2.5 text-yellow-300 hover:text-yellow-200"
                            >
                                open -&gt;
                            </a>
                        )}
                    </div>
                </article>
            ))}
        </div>
    </section>
);
