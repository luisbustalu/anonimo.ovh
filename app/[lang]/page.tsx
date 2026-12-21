import { notFound } from "next/navigation";
import { NavigationBar } from "../components/NavigationBar";
import { HeroSection } from "../components/HeroSection";
import { NowSection } from "../components/NowSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { AboutSection } from "../components/AboutSection";
import { Footer } from "../components/Footer";
import { dictionaries, isLocale } from "../i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const t = dictionaries[lang];

    return (
        <div className="mx-auto max-w-[1088px] px-6 font-sans leading-relaxed">
            <NavigationBar locale={lang} t={t.nav} />
            <main>
                <HeroSection t={t.hero} />
                <NowSection t={t.now} />
                <ProjectsSection t={t.projects} />
                <AboutSection t={t.about} />
            </main>
            <Footer t={t.footer} />
        </div>
    );
}
