import { useEffect, useRef, useState } from "react";
import { education } from "./aboutData";
import AboutCard from "./aboutCard";

export default function EducationTimeline() {
  const timelineRef = useRef(null);
  const markerRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [visibleEntries, setVisibleEntries] = useState([]);

  useEffect(() => {
    const updateProgress = () => {
      if (!timelineRef.current) return;
      const bounds = timelineRef.current.getBoundingClientRect();
      const revealPoint = window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, (revealPoint - bounds.top) / bounds.height)));
      const reachedEntries = markerRefs.current.flatMap((marker, index) =>
        marker?.getBoundingClientRect().top <= revealPoint ? [index] : [],
      );
      setVisibleEntries((visible) =>
        visible.length === reachedEntries.length &&
        visible.every((index, position) => index === reachedEntries[position])
          ? visible
          : reachedEntries,
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <ol ref={timelineRef} aria-label="Education timeline" className="relative space-y-8 py-4">
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-3 w-0.5 origin-top bg-border lg:left-1/2 lg:-translate-x-1/2"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-3 z-10 w-0.5 origin-top bg-primary lg:left-1/2 lg:-translate-x-1/2"
        style={{ height: "100%", transform: `scaleY(${progress})` }}
      />
      {education.map((item, index) => (
        <li
          key={item.school}
          className={`relative pl-10 transition-all duration-700 motion-reduce:transform-none motion-reduce:transition-none lg:w-[calc(50%-2rem)] lg:pl-0 ${index % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"} ${visibleEntries.includes(index) ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
        >
          <span
            ref={(node) => { markerRefs.current[index] = node; }}
            data-index={index}
            aria-hidden="true"
            className={`absolute top-6 left-[0.3125rem] z-20 size-4 rounded-full ring-4 ring-background transition-colors ${index % 2 === 0 ? "lg:-left-10 lg:right-auto" : "lg:left-auto lg:-right-10"} ${visibleEntries.includes(index) ? "bg-primary" : "bg-muted-foreground"}`}
          />
          <AboutCard education={item} />
        </li>
      ))}
    </ol>
  );
}
