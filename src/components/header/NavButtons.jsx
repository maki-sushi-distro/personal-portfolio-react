import { Button } from "@/components/ui/button";
import { openGitHub } from "@/lib/openGitHub";

function downloadResume() {
  const link = document.createElement("a");
  link.href = `${import.meta.env.BASE_URL}resume.pdf`;
  link.download = "resume.pdf";
  link.click();
}

export default function NavButtons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        type="button"
        variant="outline"
        className="h-11 px-3 text-base lg:px-5"
        onClick={openGitHub}
      >
        GitHub
      </Button>
      <Button
        type="button"
        className="h-11 px-3 text-base lg:px-5"
        onClick={downloadResume}
      >
        Download CV
      </Button>
    </div>
  );
}
