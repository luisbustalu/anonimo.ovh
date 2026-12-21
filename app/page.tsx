import { NavigationBar } from "./components/NavigationBar";
import { HeroSection } from "./components/HeroSection";
import { NowSection } from "./components/NowSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";

export default function Home() {
    return (
        <div className="mx-auto max-w-[1088px] px-6 font-sans leading-relaxed">
            <NavigationBar />
            <main>
                <HeroSection />
                <NowSection />
                <ProjectsSection />
                <AboutSection />
            </main>
            <Footer />
        </div>
    );
}
