"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CopyFieldProps {
  label: string;
  value: string;
  buttonLabel?: string;
  testId?: string;
}

export function CopyField({
  label,
  value,
  buttonLabel = "Copiar",
  testId,
}: CopyFieldProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      setTimeout(setStatus, 2000, "idle");
    } catch {
      setStatus("error");
      setTimeout(setStatus, 2500, "idle");
    }
  };

  return (
    <div className="rounded-lg border bg-muted/40 p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-testid={testId}
          onClick={handleCopy}
        >
          {status === "copied" ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              {buttonLabel}
            </>
          )}
        </Button>
      </div>
      <div className="overflow-x-auto rounded bg-background px-3 py-2 border">
        <code className="text-xs font-mono text-foreground break-all">
          {value}
        </code>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${label} copiado al portapapeles.`
          : status === "error"
            ? `No se pudo copiar ${label}. Selecciona el texto manualmente.`
            : ""}
      </p>
      {status === "error" && (
        <p className="text-xs text-destructive">
          No se pudo acceder al portapapeles. Copia el valor manualmente.
        </p>
      )}
    </div>
  );
}
