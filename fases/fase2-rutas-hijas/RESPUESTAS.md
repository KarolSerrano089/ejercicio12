# Respuestas (hasta esta fase)

**¿Diferencia entre `routerLink="materiales"` y `routerLink="/materiales"`?**
Sin barra inicial la ruta es *relativa*: se calcula desde la ruta activa del componente (desde `/aula` genera `/aula/materiales`). Con barra inicial es *absoluta*: se calcula desde la raíz (`/materiales`, que no existe).
