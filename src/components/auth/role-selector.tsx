"use client";

import { Briefcase, Check, GraduationCap } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

type Role = "mentor" | "student";

interface RoleSelectorProps {
  value: Role | null;
  onChange: (role: Role) => void;
  error?: string;
}

interface RoleOption {
  value: Role;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const roleOptions: RoleOption[] = [
  {
    value: "student",
    label: "Estudiante",
    description: "Aprende de expertos en tu área",
    icon: <GraduationCap className="h-5 w-5 shrink-0" />,
  },
  {
    value: "mentor",
    label: "Mentor",
    description: "Comparte experiencia y genera ingresos",
    icon: <Briefcase className="h-5 w-5 shrink-0" />,
  },
];

export function RoleSelector({ value, onChange, error }: RoleSelectorProps) {
  return (
    <div data-testid="roleSelector" className="space-y-2">
      <RadioGroup
        value={value ?? ""}
        onValueChange={(nextValue) => onChange(nextValue as Role)}
        aria-label="Rol de la cuenta"
        className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3"
      >
        {roleOptions.map((option) => {
          const isSelected = value === option.value;
          const id = `role-option-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={id}
              data-testid={`${option.value}_role_card`}
              className={cn(
                "relative flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 p-3.5 text-center transition-all duration-200",
                "hover:border-primary/50 hover:bg-primary/5",
                "focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ring-offset-background",
                isSelected
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-background",
                error && !isSelected && "border-destructive/50"
              )}
            >
              <RadioGroupItem id={id} value={option.value} className="sr-only" />
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              )}
              <div
                className={cn(
                  "rounded-full p-2 transition-colors",
                  isSelected
                    ? "bg-primary/15 text-link"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {option.icon}
              </div>
              <div className="space-y-0.5">
                <p className="font-semibold text-sm whitespace-nowrap">
                  {option.label}
                </p>
                <p className="text-xs text-muted-foreground leading-snug">
                  {option.description}
                </p>
              </div>
            </label>
          );
        })}
      </RadioGroup>
      {error && (
        <p data-testid="role_error" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
