import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QaRoleLogin } from "@/components/auth/qa-role-login";
import type { QaGuideConfig } from "../qa-config";

interface QaQuickStartProps {
  config: QaGuideConfig;
}

export function QaQuickStart({ config }: QaQuickStartProps) {
  return (
    <header className="rounded-xl border bg-card p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="default">{config.environmentLabel}</Badge>
        <Badge variant="outline" data-testid="qa-build-sha" className="font-mono">
          build: {config.buildShaShort}
        </Badge>
        <Badge variant="secondary" className="gap-1">
          <ShieldCheck className="h-3.5 w-3.5" />
          Sin credenciales expuestas
        </Badge>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Prueba MyMentor en staging
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
          Punto de entrada comunitario para testers y agentes: acceso seguro por
          rol, contrato OpenAPI en vivo, mapa de selectores estables y acceso de
          solo lectura a datos.
        </p>
      </div>

      <QaRoleLogin />

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Button asChild size="sm" variant="outline">
          <Link href="/login">Ingreso manual (/login)</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link href="/mentors">Explorar mentores</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <a
            href={config.jiraProjectUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="qa_jira_link"
          >
            Reportar en Jira ({config.jiraProjectKey})
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </header>
  );
}
