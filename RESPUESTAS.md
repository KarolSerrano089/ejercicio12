# Respuestas a las preguntas de la actividad (Angular Router)

**Fase II · ¿Diferencia entre `routerLink="materiales"` y `routerLink="/materiales"`?**
Sin barra inicial la ruta es *relativa*: se calcula a partir de la ruta activa del componente (desde `/aula` genera `/aula/materiales`). Con barra inicial es *absoluta*: se calcula desde la raíz (`/materiales`, que aquí no existe y acabaría en la página no encontrada).

**Fase III · ¿Diferencia entre `snapshot.paramMap` y `paramMap`?**
`snapshot.paramMap` es una foto de los parámetros en el momento de crear el componente; si Angular reutiliza el componente al pasar de `/aula/materiales/7` a `/aula/materiales/12`, el valor no se actualiza. `paramMap` es un Observable que emite cada vez que cambian los parámetros, y con `| async` la plantilla se actualiza.

**Fase IV · Sustituir, combinar y conservar parámetros**
- Sustituir (por defecto): los `queryParams` del enlace reemplazan a los actuales.
- `queryParamsHandling="merge"`: se combinan los del enlace con los actuales.
- `queryParamsHandling="preserve"`: se conservan los actuales tal cual.

**Fase V · ¿Qué devuelve `import()` y en qué se diferencia de una importación estática?**
Devuelve una *Promise* que se resuelve con el módulo cuando el archivo se ha descargado. La importación estática (`import ... from`) se incluye en el bundle inicial; `import()` genera un chunk aparte que solo se descarga cuando se necesita.

**Fase V · `component` frente a `loadComponent`**
`component` recibe la clase ya importada (carga estática, dentro del bundle inicial). `loadComponent` recibe una función que importa el componente bajo demanda (carga diferida).

**Fase VI · ¿Qué archivo define cada nivel de la jerarquía?**
- `app.routes.ts`: primer nivel (`inicio`, `aula` con `loadChildren`, `ayuda` con `loadComponent`, redirecciones y `**`).
- `aula.routes.ts` (`AULA_ROUTES`): `path: ''` con `AulaComponent` y sus `children` (redirección, `materiales`, `materiales/:id`, `avisos`).
