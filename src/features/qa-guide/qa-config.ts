export interface QaSectionNavItem {
  id: string
  label: string
}

export interface QaRoleGuide {
  role: 'student' | 'mentor'
  title: string
  summary: string
  checks: string[]
}

export interface QaSmokeStep {
  step: number
  title: string
  action: string
  expected: string
}

export interface QaSelectorEntry {
  scope: string
  testId: string
  notes: string
}

export interface QaTroubleshootingItem {
  symptom: string
  fix: string
}

export interface QaEnvVarDoc {
  name: string
  scope: 'tester' | 'server'
  purpose: string
}

export interface QaGuideConfig {
  environmentLabel: string
  buildShaShort: string
  jiraProjectKey: string
  jiraProjectUrl: string
  repoUrl: string
  stagingUrl: string
  openApiAliasPath: string
  openApiCanonicalPath: string
  apiDocsPath: string
  slackChannelName: string
  slackCanvasSection: string
  postgresTemplate: string
  sections: QaSectionNavItem[]
  roles: QaRoleGuide[]
  smokeSteps: QaSmokeStep[]
  selectors: QaSelectorEntry[]
  envVars: QaEnvVarDoc[]
  troubleshooting: QaTroubleshootingItem[]
}

export const QA_GUIDE_METADATA = {
  title: 'Guía QA · MyMentor',
  description:
    'Guía comunitaria de pruebas en staging para MyMentor: acceso QA seguro, mapa de data-testid, OpenAPI en vivo y acceso de solo lectura.',
}

export function formatShortBuildSha(rawSha: string | undefined): string {
  const trimmed = rawSha?.trim()
  if (!trimmed) return 'Versión no disponible'
  return trimmed.slice(0, 7)
}

export function buildQaGuideConfig(options?: {
  commitSha?: string
  environmentLabel?: string
}): QaGuideConfig {
  return {
    environmentLabel: options?.environmentLabel || 'Staging',
    buildShaShort: formatShortBuildSha(options?.commitSha),
    jiraProjectKey: 'MYM',
    jiraProjectUrl: 'https://upexguild1.atlassian.net/projects/MYM',
    repoUrl: 'https://github.com/upex-galaxy/upex-my-mentor',
    stagingUrl: 'https://staging-upexmymentor.vercel.app',
    openApiAliasPath: '/api/openapi.json',
    openApiCanonicalPath: '/api/openapi',
    apiDocsPath: '/api-docu',
    slackChannelName: '#gremio-proyectos',
    slackCanvasSection: 'MyMentor (MYM) → Credenciales y conexión de solo lectura',
    postgresTemplate:
      'POSTGRES_URL=postgresql://<qa_readonly_user>:<encoded_password>@<issued_host>:<issued_port>/<database>?sslmode=verify-full',
    sections: [
      { id: 'inicio', label: '1. Inicio y roles' },
      { id: 'ui', label: '2. Pruebas UI y selectores' },
      { id: 'api', label: '3. API y OpenAPI' },
      { id: 'datos', label: '4. Datos y DBHub' },
      { id: 'agentes', label: '5. Agentes y automatización' },
      { id: 'ayuda', label: '6. Solución de problemas' },
    ],
    roles: [
      {
        role: 'student',
        title: 'Estudiante (student)',
        summary: 'Explora el directorio de mentores verificados, filtra por especialidad y revisa tu panel.',
        checks: [
          'Verifica el badge de rol en /dashboard (user_role_badge).',
          'Abre /mentors, busca por palabra clave y aplica filtros.',
          'Las cuentas sintéticas de práctica no reciben correos reales.',
        ],
      },
      {
        role: 'mentor',
        title: 'Mentor (mentor)',
        summary: 'Revisa tu panel de mentor, disponibilidad horaria y canales de comunicación.',
        checks: [
          'Confirma acceso a Disponibilidad y Canales desde la barra de navegación.',
          'Verifica que /admin/applications redirige o niega acceso a cuentas no admin.',
          'Cierra sesión antes de cambiar de rol o usa una ventana independiente.',
        ],
      },
    ],
    smokeSteps: [
      {
        step: 1,
        title: 'Explorar desde la portada',
        action: 'Abre / y haz clic en «Explorar Mentores» (explore_mentors_button).',
        expected: 'Navega a /mentors con las tarjetas visibles por encima del pliegue en móvil y escritorio.',
      },
      {
        step: 2,
        title: 'Buscar, filtrar y limpiar',
        action: 'Escribe zzmymnone942 en keyword_search_input y luego pulsa «Limpiar filtros».',
        expected: 'Muestra el estado vacío en español («Sin resultados para «zzmymnone942»») y al limpiar recupera el catálogo.',
      },
      {
        step: 3,
        title: 'Verificar tema y autenticación',
        action: 'Alterna modo claro/oscuro con theme_toggle y abre /login y /signup.',
        expected: 'Alto contraste en ambos temas, etiquetas de rol sin saltos de línea y botón de envío visible.',
      },
    ],
    selectors: [
      { scope: 'Landing', testId: 'heroSection', notes: 'Sección principal de la portada.' },
      { scope: 'Landing', testId: 'explore_mentors_button', notes: 'CTA principal hacia /mentors.' },
      { scope: 'Landing', testId: 'how_it_works_button', notes: 'CTA secundario hacia /how-it-works.' },
      { scope: 'Navegación', testId: 'theme_toggle', notes: 'Interruptor de tema claro/oscuro.' },
      { scope: 'Navegación', testId: 'qa_guide_link', notes: 'Acceso directo a /qa.' },
      { scope: 'Login / Signup', testId: 'loginPage', notes: 'Contenedor de /login.' },
      { scope: 'Login / Signup', testId: 'loginCard', notes: 'Tarjeta del formulario de ingreso.' },
      { scope: 'Login / Signup', testId: 'student_demo_button', notes: 'Acceso rápido QA para Estudiante (reemplaza el antiguo autocompletado).' },
      { scope: 'Login / Signup', testId: 'mentor_demo_button', notes: 'Acceso rápido QA para Mentor (reemplaza el antiguo autocompletado).' },
      { scope: 'Login / Signup', testId: 'qa_session_status', notes: 'Estado de sesión QA activa cuando ya hay usuario autenticado.' },
      { scope: 'Login / Signup', testId: 'qa_logout_button', notes: 'Cierra sesión antes de cambiar de rol QA.' },
      { scope: 'Login / Signup', testId: 'email_input', notes: 'Campo de correo en login y registro.' },
      { scope: 'Login / Signup', testId: 'submit_button', notes: 'Botón principal de envío.' },
      { scope: 'Login / Signup', testId: 'roleSelector', notes: 'Selector accesible de rol en /signup.' },
      { scope: 'Login / Signup', testId: 'student_role_card', notes: 'Opción Estudiante en /signup.' },
      { scope: 'Login / Signup', testId: 'mentor_role_card', notes: 'Opción Mentor en /signup.' },
      { scope: 'Directorio', testId: 'mentorsPage', notes: 'Contenedor de /mentors.' },
      { scope: 'Directorio', testId: 'mentorFilters', notes: 'Barra móvil o panel lateral de filtros.' },
      { scope: 'Directorio', testId: 'keyword_search_input', notes: 'Búsqueda por palabra clave.' },
      { scope: 'Directorio', testId: 'filters_dialog_button', notes: 'Abre el diálogo de filtros en móvil.' },
      { scope: 'Directorio', testId: 'apply_filters_button', notes: 'Aplica los filtros elegidos en el diálogo móvil.' },
      { scope: 'Directorio', testId: 'skill_badge', notes: 'Acotar siempre dentro de mentorCard o mentorFilters.' },
      { scope: 'Directorio', testId: 'clear_filters_button', notes: 'Restablece búsqueda y especialidades.' },
      { scope: 'Directorio', testId: 'results_count', notes: 'Contador de mentores encontrados (aria-live).' },
      { scope: 'Directorio', testId: 'mentorCard', notes: 'Tarjeta individual de mentor.' },
      { scope: 'Directorio', testId: 'name_text', notes: 'Nombre del mentor dentro de mentorCard.' },
      { scope: 'Directorio', testId: 'hourly_rate_text', notes: 'Tarifa por hora dentro de mentorCard.' },
      { scope: 'Directorio', testId: 'view_profile_button', notes: 'Enlace al perfil detallado del mentor.' },
      { scope: 'Directorio', testId: 'empty_state_no_results', notes: 'Estado vacío cuando los filtros no devuelven resultados.' },
      { scope: 'Directorio', testId: 'empty_state_no_mentors', notes: 'Estado vacío cuando no hay mentores verificados en el catálogo.' },
      { scope: 'Directorio', testId: 'mentors_retry_button', notes: 'Botón de reintento ante error de carga.' },
      { scope: 'Dashboard / Guía', testId: 'dashboardPage', notes: 'Contenedor de /dashboard.' },
      { scope: 'Dashboard / Guía', testId: 'user_role_badge', notes: 'Indicador del rol activo en el panel.' },
      { scope: 'Dashboard / Guía', testId: 'qaPage', notes: 'Contenedor principal de /qa.' },
      { scope: 'Dashboard / Guía', testId: 'qa-build-sha', notes: 'Hash corto del commit desplegado.' },
      { scope: 'Dashboard / Guía', testId: 'qa_openapi_copy', notes: 'Botón para copiar la URL de /api/openapi.json.' },
      { scope: 'Dashboard / Guía', testId: 'qa_api_docs', notes: 'Enlace a la documentación interactiva /api-docu.' },
      { scope: 'Dashboard / Guía', testId: 'qa_canvas_link', notes: 'Bloque con referencia al Canvas de #gremio-proyectos.' },
      { scope: 'Dashboard / Guía', testId: 'qa_testid_map', notes: 'Tabla filtrable de selectores estables.' },
      { scope: 'Dashboard / Guía', testId: 'qa_jira_link', notes: 'Enlace al proyecto MYM en Jira.' },
    ],
    envVars: [
      { name: 'POSTGRES_URL', scope: 'tester', purpose: 'URI de conexión Postgres de solo lectura (obtener en #gremio-proyectos).' },
      { name: 'POSTGRES_HOST / POSTGRES_USER / POSTGRES_PASSWORD / POSTGRES_DATABASE', scope: 'tester', purpose: 'Alternativa por campos separados para clientes SQL.' },
      { name: 'DBHUB_TYPE / DBHUB_HOST / DBHUB_PORT / DBHUB_DATABASE / DBHUB_USER / DBHUB_PASSWORD', scope: 'tester', purpose: 'Variables locales sugeridas para conectar un cliente MCP DBHub de solo lectura.' },
      { name: 'OPENAPI_SPEC_PATH', scope: 'tester', purpose: 'Apunta a https://staging-upexmymentor.vercel.app/api/openapi.json para clientes OpenAPI.' },
      { name: 'QA_LOGIN_ENABLED / QA_STAGING_PROJECT_REF', scope: 'server', purpose: 'Interruptores de servidor que solo habilitan el acceso rápido QA en una base staging aislada.' },
    ],
    troubleshooting: [
      {
        symptom: 'Aparece «Acceso demo en preparación» y los botones QA están deshabilitados.',
        fix: 'El entorno actual aún comparte base de datos o tiene QA_LOGIN_ENABLED desactivado por seguridad. Usa /login con una cuenta de prueba o crea una cuenta en /signup.',
      },
      {
        symptom: 'Error 409 al cambiar de rol QA.',
        fix: 'Ya existe una sesión activa en el navegador. Pulsa «Cerrar sesión para cambiar de rol» o abre una ventana/contexto independiente.',
      },
      {
        symptom: 'GET /api/messages/unread-count devuelve 401 desde Postman o cURL.',
        fix: 'Un cliente API nuevo no incluye las cookies de sesión del navegador. Inicia sesión primero o envía un token Bearer válido.',
      },
      {
        symptom: 'La especificación OpenAPI parece desactualizada.',
        fix: 'Consulta /api/openapi.json (o /api/openapi) con recarga sin caché; en staging y preview se sirve con Cache-Control: no-store.',
      },
      {
        symptom: 'No encuentro la cadena de conexión a base de datos o el Canvas.',
        fix: 'Las credenciales nunca se publican en /qa ni en git. Pide acceso al Canvas fijado en #gremio-proyectos y guarda los valores solo en tu .env local.',
      },
      {
        symptom: 'No llega el correo de recuperación de contraseña en una cuenta demo.',
        fix: 'Las cuentas sintéticas de QA no tienen bandeja de correo real. Para probar recuperación o notificaciones, regístrate con un correo propio en /signup.',
      },
    ],
  }
}
