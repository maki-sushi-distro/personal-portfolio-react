import { HomeButtons } from "./homeButtons";
export default function homeAbout() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="mx-auto grid max-w-6xl items-center gap-[clamp(0.75rem,3vw,1.5rem)] bg-background p-20 max-[20rem]:p-3 lg:max-w-7xl lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-10 lg:px-14"
    >
      <div className="grid aspect-square w-[min(100%,25rem,calc(15rem_+_12.5vw))] place-items-center place-self-center max-lg:max-w-[38svh] max-[20rem]:max-w-[min(85%,38svh)]">
        <div className="w-[90%] overflow-hidden rounded-2xl bg-gray-700">
          <img
            src={`${import.meta.env.BASE_URL}profile.svg`}
            alt="Mac Robert Savandal"
            className="block h-auto w-full"
          />
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-col items-center gap-2 text-center lg:items-start lg:text-left">
        <p className="text-[clamp(1.2rem,calc(1.125rem_+_0.5vw),1.5rem)] leading-snug font-medium text-muted-foreground">
          Hi, I am
        </p>
        <h1
          id="home-heading"
          className="text-[clamp(3rem,calc(2rem_+_5vw),6rem)] leading-none font-bold tracking-tight max-[20rem]:text-[clamp(1.5rem,15vw,3rem)]"
        >
          Mac Robert Savandal
        </h1>
        <h2 className="text-[clamp(1.5rem,calc(1.25rem_+_1.25vw),2.25rem)] leading-snug font-black text-blue-950 max-[20rem]:text-2xl">
          Full-stack Web Developer
        </h2>

        <p>
          I build dashboards, client portals, and custom tools with Laravel and
          React to help businesses cut down on manual work.
        </p>

        <HomeButtons />
      </div>
    </section>
  );
}
