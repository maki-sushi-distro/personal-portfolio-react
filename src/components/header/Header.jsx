import { useId, useRef, useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Navigation } from "@/components/header/Navigation";
import { Button } from "@/components/ui/button";
import NavButtons from "./NavButtons";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const menuId = useId();

  function handleEscape(event) {
    if (event.key !== "Escape" || !isMenuOpen) return;

    setIsMenuOpen(false);
    menuButton.current?.focus();
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsMenuOpen(false);
    }
  }

  return (
    <header
      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 bg-background p-3 sm:gap-x-4 sm:p-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
      onBlur={handleBlur}
      onKeyDown={handleEscape}
    >
      <a href="#home" className="justify-self-start text-lg font-extrabold sm:text-xl md:text-2xl">
        Maki-sushi
      </a>
      <Button
        ref={menuButton}
        type="button"
        variant="outline"
        className="h-11 justify-self-end px-3 text-base md:hidden"
        aria-controls={menuId}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        Menu
        <ChevronDownIcon aria-hidden="true" className={isMenuOpen ? "rotate-180" : undefined} />
      </Button>
      <div
        id={menuId}
        className={`col-span-2 min-w-0 gap-2 border-t border-border pt-2 md:contents ${isMenuOpen ? "grid" : "hidden"}`}
      >
        <Navigation onNavigate={() => setIsMenuOpen(false)} />
        <div className="min-w-0 max-w-full py-2 md:justify-self-end md:py-0">
          <NavButtons />
        </div>
      </div>
    </header>
  );
}
