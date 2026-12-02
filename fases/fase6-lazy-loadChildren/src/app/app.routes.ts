import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { NoEncontradoComponent } from './pages/no-encontrado/no-encontrado.component';

export const routes: Routes = [
  // Redirecciones (siempre antes de la ruta comodín **)
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'portal', redirectTo: '/aula', pathMatch: 'full' },

  { path: 'inicio', component: InicioComponent },

  // Fase VI: lazy loading de la sección completa con loadChildren
  {
    path: 'aula',
    loadChildren: () =>
      import('./pages/aula/aula.routes').then(m => m.AULA_ROUTES)
  },

  // Fase V: lazy loading con loadComponent
  {
    path: 'ayuda',
    loadComponent: () =>
      import('./pages/ayuda/ayuda.component').then(m => m.AyudaComponent)
  },

  // 5.5 Redirección que conserva un parámetro
  {
    path: 'antiguo-material/:id',
    redirectTo: '/aula/materiales/:id',
    pathMatch: 'full'
  },

  // Ruta comodín: siempre la última
  { path: '**', component: NoEncontradoComponent }
];
