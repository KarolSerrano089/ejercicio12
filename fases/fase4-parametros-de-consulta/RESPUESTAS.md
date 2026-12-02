# Respuestas (hasta esta fase)

**¿Diferencia entre `routerLink="materiales"` y `routerLink="/materiales"`?**
Sin barra inicial la ruta es *relativa*: se calcula desde la ruta activa del componente (desde `/aula` genera `/aula/materiales`). Con barra inicial es *absoluta*: se calcula desde la raíz (`/materiales`, que no existe).

**¿Diferencia entre `snapshot.paramMap` y `paramMap`?**
`snapshot.paramMap` es una foto de los parámetros al crear el componente; si Angular lo reutiliza al pasar de `/aula/materiales/7` a `/12`, no se actualiza. `paramMap` es un Observable que emite en cada cambio; con `| async` la plantilla se actualiza.

**Sustituir, combinar y conservar parámetros**
- Sustituir (por defecto): los `queryParams` del enlace reemplazan a los actuales.
- `merge`: se combinan los del enlace con los actuales.
- `preserve`: se conservan los actuales tal cual.
