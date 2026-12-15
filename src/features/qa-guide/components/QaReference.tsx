"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CopyField } from "./CopyField";
import type { QaGuideConfig } from "../qa-config";

interface QaReferenceProps {
  config: QaGuideConfig;
}

interface ProbeState {
  status: "idle" | "loading" | "done" | "error";
  httpStatus?: number;
  summary?: string;
}

export function QaSelectorMap({ config }: QaReferenceProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return config.selectors;
    return config.selectors.filter(
      (item) =>
        item.testId.toLowerCase().includes(q) ||
        item.scope.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q)
    );
  }, [config.selectors, query]);

  return (
    <div data-testid="qa_testid_map" className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          aria-label="Filtrar selectores data-testid"
          placeholder="Filtrar por selector, pantalla o nota..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 font-semibold">Pantalla</th>
              <th className="px-3 py-2.5 font-semibold">data-testid</th>
              <th className="px-3 py-2.5 font-semibold">Uso recomendado</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((entry) => (
              <tr key={`${entry.scope}-${entry.testId}`} className="bg-card">
                <td className="px-3 py-2.5 whitespace-nowrap font-medium">
                  {entry.scope}
                </td>
                <td className="px-3 py-2.5 whitespace-nowrap">
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                    {entry.testId}
                  </code>
                </td>
                <td className="px-3 py-2.5 text-muted-foreground">
                  {entry.notes}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-3 py-4 text-center text-muted-foreground"
                >
                  No hay selectores que coincidan con «{query}».
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function QaApiReference({ config }: QaReferenceProps) {
  const [probe, setProbe] = useState<ProbeState>({ status: "idle" });
  const openApiUrl = `${config.stagingUrl}${config.openApiAliasPath}`;

  const runReadProbe = async () => {
    setProbe({ status: "loading" });
    try {
      const res = await fetch("/api/mentors", { cache: "no-store" });
      const data = await res.json().catch(() => null);
      const count = Array.isArray(data?.mentors)
        ? data.mentors.length
        : Array.isArray(data?.data)
          ? data.data.length
          : Array.isArray(data)
            ? data.length
            : null;
      setProbe({
        status: "done",
        httpStatus: res.status,
        summary:
          count !== null
            ? `Respuesta JSON válida (${count} mentores recibidos en la muestra).`
            : "Respuesta JSON recibida correctamente.",
      });
    } catch {
      setProbe({
        status: "error",
        summary: "No se pudo completar la lectura de /api/mentors.",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm">
          <Link href={config.apiDocsPath} data-testid="qa_api_docs">
            Abrir documentación
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={runReadProbe}
          disabled={probe.status === "loading"}
        >
          <Play className="h-3.5 w-3.5" />
          {probe.status === "loading" ? "Probando..." : "Probar lectura"}
        </Button>
      </div>

      {probe.status !== "idle" && (
        <div
          aria-live="polite"
          className="rounded-lg border bg-muted/40 p-3 text-sm flex flex-wrap items-center gap-2"
        >
          {probe.httpStatus && (
            <Badge variant={probe.httpStatus < 400 ? "default" : "destructive"}>
              HTTP {probe.httpStatus}
            </Badge>
          )}
          <span className="text-muted-foreground">{probe.summary}</span>
        </div>
      )}

      <CopyField
        label="OpenAPI JSON (en vivo)"
        value={openApiUrl}
        buttonLabel="Copiar OpenAPI"
        testId="qa_openapi_copy"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg border bg-card p-3.5 space-y-1">
          <p className="font-semibold">Lectura pública segura</p>
          <code className="text-xs font-mono text-link">GET /api/mentors</code>
          <p className="text-xs text-muted-foreground">
            Devuelve 200 JSON sin sesión. Ideal para validar conectividad y
            esquema.
          </p>
        </div>
        <div className="rounded-lg border bg-card p-3.5 space-y-1">
          <p className="font-semibold">Verificación de autenticación</p>
          <code className="text-xs font-mono text-link">
            GET /api/messages/unread-count
          </code>
          <p className="text-xs text-muted-foreground">
            Devuelve 401 anónimo y 200 con cookie de sesión o Bearer JWT. Un
            cliente API nuevo no comparte cookies del navegador.
          </p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Ruta canónica compatible:{" "}
        <code className="font-mono">{config.openApiCanonicalPath}</code>. Las
        rutas internas de cron, webhooks de Stripe y limpieza no forman parte de
        las pruebas públicas.
      </p>
    </div>
  );
}
