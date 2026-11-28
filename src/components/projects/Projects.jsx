import ProjectCard from "./projectCard";
import alrmPreview from "@/assets/absenteeism-late-report-and-excuse-vercel-app-2026-11-28-21_13_07.svg";
import budgetPlannerScreenshot from "@/assets/screencapture-budget-management-app-lovat-vercel-app-2026-11-28-06_25_32.png";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[90rem] border-t border-border px-4 py-12 sm:px-8 sm:py-16 lg:py-20"
    >
      <div className="mx-auto text-center mb-20 max-w-2xl space-y-3 lg:mb-30">
        <h2
          id="projects-heading"
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Projects
        </h2>
        <p className="text-md leading-relaxed text-muted-foreground sm:text-base">
          The following shows the projects I've worked on. While this list is
          not exhaustive, it serves to highlight the range of my skills and the
          types of problems I enjoy solving.
        </p>
      </div>
      <div className="space-y-12">
        <ProjectCard
          title="Budget Planner"
          role="Full-stack Developer"
          image={budgetPlannerScreenshot}
          alt="Budget Planner landing page showing a sample budget, the student toolkit, and how to get started"
          height={2430}
          description="A personal finance web application designed for students and individuals who manage a regular allowance. It combines monthly budget planning, daily meal budgeting, and expense tracking."
          features={[
            "Monthly allowance planning",
            "Daily meal budgeting",
            "Planned allocations for recurring needs",
            "Expense tracking with categories",
            "Weekly & monthly spending reports",
            "Google sign-in & account management",
            "Responsive mobile-first interface",
            "Data visualization with Recharts",
          ]}
          href="https://github.com/maki-sushi-distro/budget-management-app"
        />
        <div className="border-t border-border pt-12">
          <ProjectCard
            title="Attendance and Excuse Letter Management (ALRM)"
            role="Frontend Developer"
            image={alrmPreview}
            alt="ALRM system landing page"
            height={3249}
            description="A school attendance application for tracking absences and late arrivals and managing the excuse letters students submit."
            features={[
              "Google SSO, email verification, and role-based access.",
              "Digital absence and late reports with optional supporting documents.",
              "Automatic routing based on class and Instructor assignments.",
              "Evidence viewing and request decision workflows.",
              "Student request history, pending-request editing/cancellation, and follow-ups.",
              "Dashboards scoped to student, class, program, or college records.",
              "Email and in-app notifications.",
              "Account, curriculum, class, and Instructor assignment management.",
              "Activity logs and role-scoped Excel/CSV reports.",
            ]}
            href="https://github.com/maki-sushi-distro/Absenteeism-Late-Report-and-Excuse-Letter-Management-Process-ALRM"
          />
        </div>
      </div>
    </section>
  );
}
