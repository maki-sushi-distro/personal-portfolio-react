import { cn } from "cn";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function ProjectCard({
  title,
  role,
  image,
  alt,
  height,
  description,
  features,
  href,
}) {
  return (
    <article className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
      <div className="mx-auto w-full min-w-0 max-w-2xl">
        <div className="relative mx-auto w-[86%] rounded-t-[clamp(0.65rem,2vw,1.25rem)] border border-zinc-700 bg-zinc-950 px-[2.5%] pt-[4%] pb-[3%] shadow-[inset_0_1px_2px_#ffffff32]">
          <span
            aria-hidden="true"
            className="absolute top-[2%] left-1/2 size-1 -translate-x-1/2 rounded-full bg-slate-500"
          />
          <div
            role="region"
            aria-label={`Scrollable ${title} website preview`}
            tabIndex={0}
            className="aspect-video overflow-x-hidden overflow-y-auto rounded-sm bg-[#e2ebe3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <img
              src={image}
              alt={alt}
              width={1907}
              height={height}
              loading="lazy"
              draggable={false}
              className="block h-auto w-full"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative h-2.5 rounded-b-[50%] bg-linear-to-b from-zinc-100 via-zinc-300 to-zinc-600 shadow-sm sm:h-3.5"
        >
          <span className="absolute inset-x-[43%] top-0 h-1/2 rounded-b-lg bg-zinc-500/45" />
        </div>
      </div>
      <div className="mx-auto w-full min-w-0 max-w-2xl">
        <h3 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl xl:text-4xl">
          {title}
        </h3>
        {role && (
          <p className="mt-2 text-lg font-bold text-blue-950 sm:text-xl">
            {role}
          </p>
        )}
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
        <details className="group mt-2">
          <summary className="flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-md text-md font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show features</span>
            <span className="hidden group-open:inline">Hide features</span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 group-open:rotate-180"
            />
          </summary>
          <ul className="grid list-disc gap-y-2 pt-2 pb-3 pl-5 text-md leading-relaxed text-muted-foreground">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
        <a
          className={cn(
            buttonVariants(),
            "mt-4 h-12 gap-2 px-6 font-semibold shadow-sm",
          )}
          href={href}
          aria-label={`View ${title} on GitHub`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
