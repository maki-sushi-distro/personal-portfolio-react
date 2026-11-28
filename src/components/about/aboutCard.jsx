import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutCard({ education }) {
  return (
    <Card>
      <CardHeader>
        <Badge variant="secondary" className="mb-2 w-fit text-sm">
          {education.years}
        </Badge>
        <CardTitle className="text-xl font-bold sm:text-2xl">{education.school}</CardTitle>
        {education.program && (
          <p className="text-base font-medium text-muted-foreground">{education.program}</p>
        )}
      </CardHeader>
      <CardContent>
        {education.description && (
          <p className="leading-relaxed text-muted-foreground">{education.description}</p>
        )}
      </CardContent>
    </Card>
  );
}
