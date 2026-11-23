import { Navigation } from "@/components/header/Navigation";
import NavButtons from "./NavButtons";

export default function Header() {
  return (
    <header className="flex w-full flex-wrap items-center gap-4 p-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <a
        href="#home"
        className="justify-self-start text-left text-3xl font-extrabold"
      >
        Maki-sushi
      </a>
      <Navigation />
      <div className="ml-auto md:ml-0 md:justify-self-end">
        <NavButtons />
      </div>
    </header>
  );
}
