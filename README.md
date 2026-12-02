# Ejercicio 12 · Navegación por rutas con Angular Router

- `proyecto-final/` → aplicación completa (estado final tras la Fase VI). Incluye `RESPUESTAS.md` y `vercel.json`.
- `fases/` → un proyecto independiente por fase (estado exacto al terminar cada una), cada uno con sus respuestas acumuladas.

## Cómo ejecutar cualquier proyecto
```bash
npm install
ng serve
```

## Fases
| Carpeta | Contenido |
|---|---|
| `fase1-rutas-basicas-redirecciones` | rutas de primer nivel, `routerLinkActive`, `/`→`/inicio`, `/portal`→`/aula`, `**` |
| `fase2-rutas-hijas` | `Aula` con `children`, segundo `router-outlet`, enlaces absoluto y relativo |
| `fase3-parametros-de-ruta` | `materiales/:id`, `paramMap`, redirección `antiguo-material/:id` |
| `fase4-parametros-de-consulta` | `queryParams`, `merge`, `preserve`, `origen` (opcional en el PDF) |
| `fase5-lazy-loadComponent` | `Ayuda` con `loadComponent` (opcional en el PDF) |
| `fase6-lazy-loadChildren` | `Aula` con `loadChildren` y `Avisos` con `loadComponent` |

## Notas
- El enunciado escribe `ng g c pages/inicio --skip-test`; en Angular 19 el flag correcto es `--skip-tests`.
- Probado en un navegador real: las 13 URLs de la tabla final, `merge`, `preserve`, enlaces relativos, salto entre ids y botón Atrás.
- **Pendiente de hacer por ti:** observar las peticiones en DevTools → Network (fases V y VI) y el despliegue en Vercel. El *Output Directory* es `dist/angular-routing/browser`. `vercel.json` hace que funcione recargar o entrar directamente en `/aula/materiales/7`.
