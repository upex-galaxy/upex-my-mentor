"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, GraduationCap, Loader2, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type QaRole = "student" | "mentor";

interface QaRoleLoginProps {
  compact?: boolean;
}

export function QaRoleLogin({ compact = false }: QaRoleLoginProps) {
  const { user, logout, isLoading: authLoading } = useAuth();
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [submittingRole, setSubmittingRole] = useState<QaRole | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/qa/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { enabled: false }))
      .then((data: { enabled?: boolean }) => {
        if (active) {
          setEnabled(Boolean(data.enabled));
        }
      })
      .catch(() => {
        if (active) {
          setEnabled(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleRoleSignIn = async (role: QaRole) => {
    if (!enabled || submittingRole) return;
    setSubmittingRole(role);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/qa/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        redirectTo?: string;
        error?: string;
      };

      if (!response.ok) {
        if (response.status === 409) {
          setErrorMessage("Ya tienes una sesión activa. Cierra sesión antes de cambiar de rol.");
        } else if (response.status === 429) {
          setErrorMessage("Demasiados intentos. Espera unos segundos e intenta de nuevo.");
        } else if (response.status === 404) {
          setEnabled(false);
          setErrorMessage("El acceso rápido QA no está habilitado en este entorno.");
        } else {
          setErrorMessage(payload.error || "No se pudo iniciar la sesión QA. Intenta nuevamente.");
        }
        setSubmittingRole(null);
        return;
      }

      const destination =
        typeof payload.redirectTo === "string" && payload.redirectTo.startsWith("/")
          ? payload.redirectTo
          : "/dashboard";
      window.location.assign(destination);
    } catch {
      setErrorMessage("Error de red al iniciar la sesión QA. Intenta nuevamente.");
      setSubmittingRole(null);
    }
  };

  if (!authLoading && user) {
    const roleLabel =
      user.role === "mentor"
        ? "Mentor"
        : user.role === "admin"
          ? "Admin"
          : "Estudiante";

    return (
      <div
        data-testid="qa_session_status"
        className="rounded-lg border bg-muted/40 p-3 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium text-foreground">
            Sesión activa: <Badge variant="secondary">{roleLabel}</Badge>
          </span>
          <Button asChild size="sm" variant="link" className="h-auto p-0">
            <Link href="/dashboard">Ver mi panel</Link>
          </Button>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-testid="qa_logout_button"
          onClick={() => logout()}
          className="w-full"
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión para cambiar de rol
        </Button>
      </div>
    );
  }

  const isDisabled = enabled !== true || submittingRole !== null;

  return (
    <div
      data-testid="qa_role_login"
      className={compact ? "space-y-2" : "rounded-lg border bg-card p-4 space-y-3"}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Acceso rápido QA
        </span>
        {enabled === false && (
          <Badge variant="outline" className="text-xs font-medium">
            Acceso demo en preparación
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          data-testid="student_demo_button"
          disabled={isDisabled}
          onClick={() => handleRoleSignIn("student")}
          className="w-full"
        >
          {submittingRole === "student" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <GraduationCap className="h-4 w-4" />
          )}
          <span>Entrar como estudiante</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          data-testid="mentor_demo_button"
          disabled={isDisabled}
          onClick={() => handleRoleSignIn("mentor")}
          className="w-full"
        >
          {submittingRole === "mentor" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Briefcase className="h-4 w-4" />
          )}
          <span>Entrar como mentor</span>
        </Button>
      </div>

      {errorMessage && (
        <p role="alert" className="text-xs text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
