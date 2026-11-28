import { useEffect, useState } from "react";

export default function sectionProgress({ sections }) {
  const [position, setPosition] = useState(0);
  const segmentCount = sections.length - 1;
  const activeIndex = Math.floor(position);
  const progress = segmentCount > 0 ? (position / segmentCount) * 100 : 0;

  useEffect(() => {
    if (segmentCount <= 0) return;

    const targets = sections.map(({ id }) => document.getElementById(id));

    function updateProgress() {
      const scrollEnd =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollY = window.scrollY;
      if (scrollEnd <= 0) {
        const linkedSection = sections.findIndex(
          ({ id }) => window.location.hash === `#${id}`,
        );
        setPosition(Math.max(0, linkedSection));
        return;
      }

      if (scrollY >= scrollEnd - 1) {
        setPosition(segmentCount);
        return;
      }

      // Each intermediate section boundary maps to the center of its marker.
      const stops = targets.map((target, index) => {
        if (index === 0) return 0;
        if (index === segmentCount) return scrollEnd;
        if (!target) return (index / segmentCount) * scrollEnd;
        return Math.min(
          scrollEnd,
          Math.max(0, scrollY + target.getBoundingClientRect().top),
        );
      });
      const currentScroll = Math.max(0, scrollY);
      const nextIndex = stops.findIndex((stop) => stop > currentScroll);
      const previousStop = stops[nextIndex - 1];
      const distance = stops[nextIndex] - previousStop;
      setPosition(nextIndex - 1 + (currentScroll - previousStop) / distance);
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("hashchange", updateProgress);

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("hashchange", updateProgress);
      observer.disconnect();
    };
  }, [sections, segmentCount]);

  return (
    <nav
      aria-label="Page sections"
      className="fixed top-1/2 right-4 z-10 hidden -translate-y-1/2 lg:block"
    >
      <div
        role="progressbar"
        aria-label="Portfolio scroll progress"
        aria-valuenow={Math.round(progress)}
        className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-border"
      >
        <div
          className="w-full rounded-full bg-primary"
          style={{ height: `${progress}%` }}
        />
      </div>
      <ol className="relative flex min-h-32 flex-col justify-between gap-4">
        {sections.map(({ id, label }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={index === activeIndex ? "location" : undefined}
              className="group relative grid size-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span
                aria-hidden="true"
                className={`size-3 rounded-full border bg-background ${
                  index <= activeIndex
                    ? "border-primary"
                    : "border-muted-foreground"
                } ${index === activeIndex ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
              />
              <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs text-popover-foreground opacity-0 shadow-sm group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
