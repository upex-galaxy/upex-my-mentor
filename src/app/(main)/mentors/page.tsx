import { createServer } from "@/lib/supabase/server";
import { MentorCard } from "@/components/mentors/mentor-card";
import { MentorFilters } from "@/components/mentors/mentor-filters";
import { MentorPagination } from "@/components/mentors/mentor-pagination";
import { ClearSearchButton } from "@/components/mentors/clear-search-button";
import { RetryMentorsButton } from "@/components/mentors/retry-mentors-button";
import { listMentors } from "@/features/mentor-discovery";

const PAGE_SIZE = 20;

export default async function MentorsPage({
  searchParams,
}: {
  searchParams: Promise<{
    keyword?: string;
    skill?: string | string[];
    cursor?: string;
    page?: string;
  }>;
}) {
  const supabase = await createServer();
  const params = await searchParams;

  const keyword = (params.keyword || "").trim().slice(0, 100);
  const skills = Array.isArray(params.skill)
    ? params.skill
    : params.skill
      ? [params.skill]
      : [];
  const cursor = params.cursor;
  const currentPage = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);

  const {
    mentors,
    hasNextPage,
    nextCursor,
    allSkills,
    hasNoMentorsInSystem,
    hasError,
  } = await listMentors(supabase, {
    keyword,
    skills,
    cursor,
    pageSize: PAGE_SIZE,
  });

  const hasPreviousPage = currentPage > 1;
  const hasFiltersApplied = Boolean(keyword || skills.length > 0);

  return (
    <div data-testid="mentorsPage">
      <div
        data-testid="page_header"
        className="bg-gradient-to-br from-purple-50 via-fuchsia-50 to-violet-50 dark:from-purple-900/40 dark:via-fuchsia-900/20 dark:to-violet-900/40 py-4 md:py-10"
      >
        <div className="container mx-auto px-4">
          <h1
            data-testid="page_title"
            className="text-2xl md:text-4xl font-bold text-foreground"
          >
            Explorar Mentores
          </h1>
          <p
            data-testid="page_description"
            className="hidden md:block mt-2 text-base md:text-lg text-muted-foreground max-w-2xl"
          >
            Encuentra al mentor ideal para acelerar tu carrera tech. Todos
            nuestros mentores son verificados y expertos en sus áreas.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-8">
          <div data-testid="filters_sidebar" className="lg:col-span-1">
            <MentorFilters allSkills={allSkills} />
          </div>

          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p
                data-testid="results_count"
                aria-live="polite"
                className="text-sm text-muted-foreground"
              >
                {mentors.length} mentor{mentors.length !== 1 ? "es" : ""} encontrado
                {mentors.length !== 1 ? "s" : ""}
                {keyword ? ` para «${keyword}»` : ""}
              </p>
            </div>

            {hasError ? (
              <div
                data-testid="mentors_error_state"
                className="rounded-lg border bg-card p-8 text-center"
              >
                <h2 className="text-lg font-semibold mb-2">
                  No pudimos cargar el directorio
                </h2>
                <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
                  Ocurrió un error al consultar los mentores disponibles. Intenta
                  recargar la lista.
                </p>
                <RetryMentorsButton />
              </div>
            ) : mentors.length > 0 ? (
              <div
                data-testid="mentors_grid"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {mentors.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            ) : hasNoMentorsInSystem ? (
              <div
                data-testid="empty_state_no_mentors"
                className="rounded-lg border bg-card p-8 text-center"
              >
                <h2 className="text-lg font-semibold mb-2">
                  Aún no hay mentores disponibles
                </h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Vuelve pronto o postúlate para ser uno de nuestros primeros
                  mentores verificados.
                </p>
              </div>
            ) : (
              <div
                data-testid="empty_state_no_results"
                className="rounded-lg border bg-card p-6 sm:p-8 text-center"
              >
                <h2 className="text-lg font-semibold mb-2">
                  {keyword
                    ? `Sin resultados para «${keyword}»`
                    : "Sin resultados para los filtros seleccionados"}
                </h2>
                <p
                  data-testid="no_results_message"
                  className="text-sm text-muted-foreground mb-4 max-w-md mx-auto"
                >
                  {keyword
                    ? "No encontramos mentores que coincidan con tu búsqueda. Prueba con otro término o limpia los filtros."
                    : "No se encontraron mentores con las especialidades seleccionadas."}
                </p>
                {hasFiltersApplied && <ClearSearchButton />}
              </div>
            )}

            <MentorPagination
              hasNextPage={hasNextPage}
              hasPreviousPage={hasPreviousPage}
              nextCursor={nextCursor}
              currentPage={currentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
