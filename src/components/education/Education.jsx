import EducationTimeline from "@/components/about/EducationTimeline";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="education-heading"
          className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Academic Background
        </h2>
        <p>
          
        </p>
        <EducationTimeline />
      </div>
    </section>
  );
}
