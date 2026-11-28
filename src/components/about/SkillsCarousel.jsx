import { useMemo } from "react";
import AutoScroll from "embla-carousel-auto-scroll";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { skillGroups } from "./aboutData";

const skills = skillGroups.flatMap(({ skills: groupSkills }) => groupSkills);

export default function SkillsCarousel() {
  const autoScroll = useMemo(
    () => AutoScroll({
      speed: 1,
      startDelay: 0,
      playOnInit: true,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    }),
    [],
  );

  return (
    <div className="relative">
      <Carousel
        plugins={[autoScroll]}
        opts={{ align: "start", loop: true }}
        aria-label="Technology skills"
      >
        <CarouselContent className="-ml-3">
          {[...skills, ...skills].map(({ name, icon: Icon, color }, index) => (
            <CarouselItem
              key={`${name}-${index}`}
              aria-hidden={index >= skills.length}
              className="basis-1/3 pl-3 md:basis-1/5 lg:basis-1/7"
            >
              <Card className="h-full border-border/70 shadow-none transition-colors hover:bg-muted/50">
                <CardContent className="flex min-h-28 flex-col items-center justify-center gap-3 p-3 text-center sm:min-h-32 sm:p-4">
                  <Icon aria-hidden="true" className="size-10 sm:size-12" style={{ color }} />
                  <span className="text-xs font-medium leading-tight sm:text-sm">{name}</span>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent sm:w-12" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent sm:w-12" />
    </div>
  );
}
