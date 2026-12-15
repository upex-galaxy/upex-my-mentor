"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { QaQuickStart } from "./QaQuickStart";
import { QaApiReference, QaSelectorMap } from "./QaReference";
import { CopyField } from "./CopyField";
import type { QaGuideConfig } from "../qa-config";

interface QaShellProps {
  config: QaGuideConfig;
}

export function QaShell({ config }: QaShellProps) {
  const [activeSection, setActiveSection] = useState(config.sections[0]?.id || "inicio");

  const handleMobileJump = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  return (
    <div data-testid="qaPage" className="mx-auto max-w-[1120px] px-4 lg:px-8 py-6 lg:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[216px_minmax(0,1fr)] gap-6 lg:gap-10 items-start">
        <aside className="lg:sticky lg:top-24 space-y-3">
          <div className="lg:hidden">
            <label htmlFor="qa-section-picker" className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">
              Ir a una sección
            </label>
            <select
              id="qa-section-picker"
              value={activeSection}
              onChange={(e) => handleMobileJump(e.target.value)}
              className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {config.sections.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.label}
                </option>
              ))}
            </select>
          </div>

          <nav aria-label="Índice de la guía QA" className="hidden lg:block rounded-xl border bg-card p-3">
            <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Contenido
            </p>
            <ul className="space-y-1">
              {config.sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={() => setActiveSection(section.id)}
                      className={`block rounded-md px-2.5 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-primary/10 font-semibold text-link"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main className="min-w-0 space-y-8">
          <QaQuickStart config={config} />

          <section id="inicio" className="scroll-mt-24 space-y-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight">1. Inicio y roles</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Usa una ventana o contexto de navegador independiente por rol.
                Reporta defectos en{" "}
                <a
                  href={config.jiraProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-link hover:underline"
                >
                  Jira {config.jiraProjectKey}
                </a>{" "}
                incluyendo ruta, rol, pasos y resultado esperado. Oculta siempre
                credenciales o tokens en las capturas.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.roles.map((roleGuide) => (
                <Card key={roleGuide.role}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{roleGuide.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2.5 text-sm">
                    <p className="text-muted-foreground">{roleGuide.summary}</p>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      {roleGuide.checks.map((check) => (
                        <li key={check}>{check}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section id="ui" className="scroll-mt-24 space-y-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                2. Pruebas UI y selectores
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Recorrido rápido de humo y catálogo de selectores{" "}
                <code className="font-mono text-xs">data-testid</code>. Acota
                selectores repetidos (como{" "}
                <code className="font-mono text-xs">skill_badge</code>) al
                contenedor de su tarjeta o filtro.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {config.smokeSteps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-lg border bg-card p-4 space-y-1.5"
                >
                  <Badge variant="outline">Paso {item.step}</Badge>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.action}</p>
                  <p className="text-xs text-foreground pt-1 border-t">
                    <strong>Esperado:</strong> {item.expected}
                  </p>
                </li>
              ))}
            </ol>

            <QaSelectorMap config={config} />
          </section>

          <section id="api" className="scroll-mt-24 space-y-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                3. API y OpenAPI
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Especificación generada desde los esquemas Zod del proyecto y
                servida en vivo desde el mismo origen.
              </p>
            </div>
            <QaApiReference config={config} />
          </section>

          <section id="datos" className="scroll-mt-24 space-y-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                4. Datos y DBHub (solo lectura)
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Por aislamiento de seguridad, esta página no publica cadenas de
                conexión ni contraseñas reales.
              </p>
            </div>

            <div
              data-testid="qa_canvas_link"
              className="rounded-lg border bg-card p-4 space-y-2 text-sm"
            >
              <p className="font-semibold">
                Dónde obtener el acceso de solo lectura
              </p>
              <p className="text-muted-foreground">
                Abre el Canvas del canal{" "}
                <Badge variant="secondary">{config.slackChannelName}</Badge> y
                busca la sección{" "}
                <span className="font-medium text-foreground">
                  {config.slackCanvasSection}
                </span>
                .
              </p>
              <ul className="list-disc pl-5 text-xs text-muted-foreground space-y-1">
                <li>Usa siempre TLS con certificado verificado (`sslmode=verify-full`).</li>
                <li>Guarda los valores únicamente en tu archivo local (`.env`), nunca en git ni capturas.</li>
                <li>Verifica tu conexión ejecutando <code className="font-mono">SELECT 1;</code>.</li>
              </ul>
            </div>

            <CopyField
              label="Plantilla de conexión (solo marcadores)"
              value={config.postgresTemplate}
              buttonLabel="Copiar plantilla"
            />

            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/60 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Variable</th>
                    <th className="px-3 py-2.5 font-semibold">Ámbito</th>
                    <th className="px-3 py-2.5 font-semibold">Propósito</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {config.envVars.map((envVar) => (
                    <tr key={envVar.name} className="bg-card">
                      <td className="px-3 py-2.5 font-mono text-xs break-all">
                        {envVar.name}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <Badge variant="outline">
                          {envVar.scope === "tester" ? "Local QA" : "Servidor"}
                        </Badge>
                      </td>
                      <td className="px-3 py-2.5 text-muted-foreground text-xs">
                        {envVar.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="agentes" className="scroll-mt-24 space-y-3">
            <h2 className="text-xl font-bold tracking-tight">
              5. Agentes y automatización
            </h2>
            <Card>
              <CardContent className="pt-5 space-y-2.5 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Playwright:</strong> abre
                  un contexto limpio por rol, entra con{" "}
                  <code className="font-mono text-xs">student_demo_button</code>{" "}
                  o{" "}
                  <code className="font-mono text-xs">mentor_demo_button</code>{" "}
                  cuando esté habilitado, espera{" "}
                  <code className="font-mono text-xs">dashboardPage</code> y
                  valida <code className="font-mono text-xs">user_role_badge</code>.
                  Nunca subas archivos de storage state al repositorio.
                </p>
                <p>
                  <strong className="text-foreground">MCP OpenAPI y DBHub:</strong>{" "}
                  configura <code className="font-mono text-xs">OPENAPI_SPEC_PATH</code>{" "}
                  apuntando a{" "}
                  <code className="font-mono text-xs">
                    {config.stagingUrl}
                    {config.openApiAliasPath}
                  </code>{" "}
                  y las variables <code className="font-mono text-xs">DBHUB_*</code>{" "}
                  en tu entorno local. Reinicia la sesión del agente después de
                  actualizar variables en <code className="font-mono text-xs">.env</code>.
                </p>
              </CardContent>
            </Card>
          </section>

          <section id="ayuda" className="scroll-mt-24 space-y-3">
            <h2 className="text-xl font-bold tracking-tight">
              6. Solución de problemas
            </h2>
            <div className="space-y-3">
              {config.troubleshooting.map((item) => (
                <Card key={item.symptom}>
                  <CardContent className="pt-4 pb-4 space-y-1 text-sm">
                    <p className="font-semibold text-foreground">{item.symptom}</p>
                    <p className="text-muted-foreground">{item.fix}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
