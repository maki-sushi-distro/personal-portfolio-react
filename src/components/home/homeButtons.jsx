import { ArrowUpRightIcon } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { contactMe } from "@/lib/contactMe";

function scrollToProjects() {
  const section = document.getElementById("projects");
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HomeButtons({ className }) {
  return (
    <div
      className={cn(
        "mt-5 flex flex-wrap items-center justify-center gap-2",
        className,
      )}
    >
      <Button
        type="button"
        variant="outline"
        className="h-11 px-5 text-base"
        onClick={scrollToProjects}
      >
        View Projects
      </Button>
      <Button type="button" className="h-11 px-5 text-base" onClick={contactMe}>
        Contact me
        <ArrowUpRightIcon aria-hidden="true" />
      </Button>
    </div>
  );
}
