import { aboutBio } from "./aboutData";
import GlassFolder from "./GlassFolder";

export default function AboutIntro() {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
      <div className="text-center lg:text-left">
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-6xl">
          {aboutBio.header}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg lg:mx-0">
          {aboutBio.description}
        </p>
      </div>
      <div className="w-full justify-self-center lg:max-w-[32rem]">
        <GlassFolder />
      </div>
    </div>
  );
}
