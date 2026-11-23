import { Button } from "@/components/ui/button";

function openGitHub() {
  window.location.assign("https://github.com/maki-sushi-distro");
}

function downloadResume() {
  const link = document.createElement("a");
  link.href = `${import.meta.env.BASE_URL}resume.pdf`;
  link.download = "resume.pdf";
  link.click();
}

export default function NavButtons() {
  return (
    <div className="flex items-center gap-2">
      <Button type="button" variant="outline" onClick={openGitHub}>
        GitHub
      </Button>
      <Button type="button" onClick={downloadResume}>
        Download Résumé
      </Button>
    </div>
  );
}