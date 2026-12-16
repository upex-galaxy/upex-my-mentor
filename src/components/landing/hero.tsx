import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Search, Star, VideoIcon } from "lucide-react";

const quickSteps = [
  {
    step: "1",
    icon: Search,
    title: "Explora mentores",
    description: "Filtra perfiles verificados por especialidad y tarifa.",
  },
  {
    step: "2",
    icon: Calendar,
    title: "Reserva tu horario",
    description: "Elige una franja disponible en tu zona horaria.",
  },
  {
    step: "3",
    icon: VideoIcon,
    title: "Conecta 1-a-1",
    description: "Resuelve dudas reales en videollamada y deja tu reseña.",
  },
];

export function Hero() {
  return (
    <section data-testid="heroSection" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-fuchsia-50 to-violet-50 dark:from-purple-950/20 dark:via-fuchsia-950/20 dark:to-violet-950/20" />

      <div className="container relative mx-auto px-4 py-8 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div
            data-testid="badge_text"
            className="mb-5 inline-flex items-center rounded-full border bg-background/80 backdrop-blur-sm px-4 py-1.5 text-sm"
          >
            <Star className="mr-2 h-4 w-4 fill-primary text-primary shrink-0" />
            <span className="font-medium">
              Conecta con expertos verificados
            </span>
          </div>

          <h1
            data-testid="headline"
            className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            Acelera tu carrera tech con{" "}
            <span className="gradient-text">mentoría personalizada</span>
          </h1>

          <p
            data-testid="subheadline"
            className="mb-6 text-base text-muted-foreground sm:text-lg md:text-xl max-w-2xl mx-auto"
          >
            Marketplace que conecta ingenieros senior verificados con
            estudiantes y profesionales tech en sesiones 1-a-1 de alto impacto.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="w-full sm:w-auto text-base px-8">
              <Link href="/mentors" data-testid="explore_mentors_button">
                Explorar Mentores
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base px-8"
            >
              <Link href="/how-it-works" data-testid="how_it_works_button">
                Cómo Funciona
              </Link>
            </Button>
          </div>

          <ol
            data-testid="hero_steps"
            className="mt-8 grid grid-cols-1 gap-3 text-left sm:mt-12 sm:grid-cols-3 sm:gap-4"
          >
            {quickSteps.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3 rounded-lg border bg-background/90 p-4 shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-link">
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {item.step}. {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
