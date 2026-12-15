"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useDebounce } from "use-debounce";
import {
  formatSkillLabel,
  normalizeSkillOptions,
} from "@/features/mentor-discovery";

interface MentorFiltersProps {
  allSkills: string[];
}

const MAX_KEYWORD_LENGTH = 100;
const DEBOUNCE_MS = 300;

export function MentorFilters({ allSkills }: MentorFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialKeyword = searchParams.get("keyword") || "";
  const initialSkillsKey = searchParams.getAll("skill").join("\u0000");

  const [keyword, setKeyword] = useState(initialKeyword);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    initialSkillsKey ? initialSkillsKey.split("\u0000") : []
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draftSkills, setDraftSkills] = useState<string[]>(selectedSkills);
  const isFirstRender = useRef(true);

  const [debouncedKeyword] = useDebounce(keyword, DEBOUNCE_MS);
  const skillOptions = useMemo(() => normalizeSkillOptions(allSkills), [allSkills]);

  useEffect(() => {
    setKeyword(initialKeyword);
  }, [initialKeyword]);

  useEffect(() => {
    const nextSkills = initialSkillsKey ? initialSkillsKey.split("\u0000") : [];
    setSelectedSkills(nextSkills);
    setDraftSkills(nextSkills);
  }, [initialSkillsKey]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const nextParams = new URLSearchParams();
    const trimmedKeyword = debouncedKeyword.trim();
    if (trimmedKeyword) {
      nextParams.set("keyword", trimmedKeyword);
    }
    selectedSkills.forEach((skill) => nextParams.append("skill", skill));

    const currentComparable = new URLSearchParams();
    const currentKeyword = (searchParams.get("keyword") || "").trim();
    if (currentKeyword) {
      currentComparable.set("keyword", currentKeyword);
    }
    searchParams.getAll("skill").forEach((skill) => currentComparable.append("skill", skill));

    if (nextParams.toString() === currentComparable.toString()) {
      return;
    }

    const queryString = nextParams.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname);
  }, [debouncedKeyword, selectedSkills, pathname, router, searchParams]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleDraftSkill = (skill: string) => {
    setDraftSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setKeyword("");
    setSelectedSkills([]);
    setDraftSkills([]);
  };

  const clearKeyword = () => {
    setKeyword("");
  };

  const handleDialogOpenChange = (open: boolean) => {
    if (open) {
      setDraftSkills(selectedSkills);
    }
    setDialogOpen(open);
  };

  const applyMobileFilters = () => {
    setSelectedSkills(draftSkills);
    setDialogOpen(false);
  };

  const hasActiveFilters = Boolean(keyword.trim() || selectedSkills.length > 0);

  return (
    <div data-testid="mentorFilters" className="lg:sticky lg:top-20 space-y-4 lg:space-y-6">
      <div className="flex items-end gap-2 lg:block">
        <div className="flex-1 min-w-0">
          <label
            htmlFor="mentor-keyword-search"
            data-testid="search_label"
            className="text-sm font-medium mb-1.5 hidden lg:block"
          >
            Buscar mentor
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="mentor-keyword-search"
              data-testid="keyword_search_input"
              aria-label="Buscar mentor"
              placeholder="Buscar mentor..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              maxLength={MAX_KEYWORD_LENGTH}
              className="pl-9 pr-9"
            />
            {keyword && (
              <button
                type="button"
                data-testid="clear_keyword_button"
                onClick={clearKeyword}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Limpiar búsqueda"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="lg:hidden shrink-0">
          <Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTrigger asChild>
              <Button
                type="button"
                variant="outline"
                data-testid="filters_dialog_button"
                className="px-3.5"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>
                  Filtros{selectedSkills.length > 0 ? ` (${selectedSkills.length})` : ""}
                </span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md max-h-[85vh] flex flex-col">
              <DialogHeader>
                <DialogTitle>Filtrar por especialidad</DialogTitle>
                <DialogDescription>
                  Selecciona una o más especialidades para acotar el directorio.
                </DialogDescription>
              </DialogHeader>
              <div className="flex-1 overflow-y-auto py-2">
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map((option) => {
                    const isSelected = draftSkills.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        data-testid="skill_badge"
                        aria-pressed={isSelected}
                        onClick={() => toggleDraftSkill(option.value)}
                        className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <Badge
                          variant={isSelected ? "default" : "outline"}
                          className="cursor-pointer px-3 py-1.5 text-xs"
                        >
                          {option.label}
                        </Badge>
                      </button>
                    );
                  })}
                </div>
              </div>
              <DialogFooter className="gap-2 sm:gap-2">
                <Button
                  type="button"
                  variant="outline"
                  data-testid="clear_filters_button"
                  onClick={() => setDraftSkills([])}
                  disabled={draftSkills.length === 0}
                >
                  Limpiar filtros
                </Button>
                <Button
                  type="button"
                  data-testid="apply_filters_button"
                  onClick={applyMobileFilters}
                >
                  Aplicar filtros
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {selectedSkills.length > 0 && (
        <div
          data-testid="active_filters_section"
          className="flex flex-wrap items-center gap-2 lg:hidden"
        >
          {selectedSkills.map((skill) => (
            <span
              key={skill}
              data-testid="active_filter_item"
              className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-medium"
            >
              <span>{formatSkillLabel(skill)}</span>
              <button
                type="button"
                data-testid="remove_filter_button"
                onClick={() => toggleSkill(skill)}
                aria-label={`Quitar filtro ${formatSkillLabel(skill)}`}
                className="rounded-full p-0.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
          <button
            type="button"
            data-testid="clear_filters_button"
            onClick={clearFilters}
            className="text-xs font-medium text-link hover:underline px-1 py-1"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      <div className="hidden lg:block space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span data-testid="skills_label" className="text-sm font-medium">
              Filtrar por especialidad
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                data-testid="clear_filters_button"
                onClick={clearFilters}
                className="text-xs font-medium text-link hover:underline"
              >
                Limpiar filtros
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {skillOptions.map((option) => {
              const isSelected = selectedSkills.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  data-testid="skill_badge"
                  aria-pressed={isSelected}
                  onClick={() => toggleSkill(option.value)}
                  className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Badge
                    variant={isSelected ? "default" : "outline"}
                    className="cursor-pointer"
                  >
                    {option.label}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>

        {selectedSkills.length > 0 && (
          <div data-testid="active_filters_section">
            <span className="text-sm font-medium mb-2 block">
              Filtros activos
            </span>
            <div className="space-y-2">
              {selectedSkills.map((skill) => (
                <div
                  key={skill}
                  data-testid="active_filter_item"
                  className="flex items-center justify-between p-2 rounded-md bg-muted"
                >
                  <span className="text-sm truncate">{formatSkillLabel(skill)}</span>
                  <button
                    type="button"
                    data-testid="remove_filter_button"
                    onClick={() => toggleSkill(skill)}
                    aria-label={`Quitar filtro ${formatSkillLabel(skill)}`}
                    className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
