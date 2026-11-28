import { Separator } from "@/components/ui/separator";
import AboutIntro from "./AboutIntro";
import SkillsCarousel from "./SkillsCarousel";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About me"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-16 sm:space-y-20 lg:space-y-24">
        <AboutIntro />

        <section aria-labelledby="skills-heading">
          <Separator className="mb-12" />
          <h2 id="skills-heading" className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Skills
          </h2>
          <SkillsCarousel />
        </section>
      </div>
    </section>
  );
}
