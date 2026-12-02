import { Routes } from '@angular/router';
import { AulaComponent } from './aula.component';
import { MaterialesComponent } from './materiales/materiales.component';
import { DetalleMaterialComponent } from './detalle-material/detalle-material.component';

// /aula ya queda definido en app.routes.ts, por eso aquí path: '' es la raíz de la sección
export const AULA_ROUTES: Routes = [
  {
    path: '',
    component: AulaComponent,
    children: [
      { path: '', redirectTo: 'materiales', pathMatch: 'full' },
      { path: 'materiales', component: MaterialesComponent },
      { path: 'materiales/:id', component: DetalleMaterialComponent },
      // 8.3 Ampliación: lazy loading de una ruta hija
      {
        path: 'avisos',
        loadComponent: () =>
          import('./avisos/avisos.component').then(m => m.AvisosComponent)
      }
    ]
  }
];
