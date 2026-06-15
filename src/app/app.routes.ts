import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard'; // 👈 Apna functional guard pull kiya

export const routes: Routes = [
  // 1. Landing Page (Loaded correctly from Barrel)
  {
    path: '',
    loadComponent: () => import('./features/landing-page/landing-page').then(m => m.LandingPage)
  },

  // 2. Auth Parent Route Mapping with Exact Folder Sibling Tokens
  {
    path: 'auth',
    loadComponent: () => import('./features/auth/auth.component').then(m => m.AuthComponent),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./features/auth/forget-password/forget-password').then(m => m.ForgetPassword)
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },

  // 3. 🌟 Master Dashboard Route (Protected with exact folder barrel tokens)
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [authGuard], // 👈 pure dashboard structural mesh ko securely lock kar diya bhai!
    children: [
      {
        path: 'home',
        loadComponent: () => import('./features/dashboard/pages/dashboard-home/dashboard-home').then(m => m.DashboardHome)
      },
      {
        path: 'pets',
        loadComponent: () => import('./features/dashboard/pages/pet-summary/pet-summary').then(m => m.PetSummaryComponent) // 👈 PetSummary ki jagah PetSummaryComponent kar do
      },
      {
        path: 'vets',
        loadComponent: () => import('./features/dashboard/pages/find-vets/find-vets').then(m => m.FindVets)
      },
      {
        path: 'vets/:id',
        loadComponent: () => import('./features/dashboard/pages/find-vets/vet-profile').then(m => m.VetProfile)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./features/dashboard/pages/appointments/appointments').then(m => m.Appointments)
      },
      {
        path: 'activities',
        loadComponent: () => import('./features/dashboard/pages/activities/activities').then(m => m.Activities)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./features/dashboard/pages/notifications/notifications').then(m => m.Notifications)
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/dashboard/pages/settings/settings').then(m => m.Settings)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },

  // Fallback Wildcard Route
  {
    path: '**',
    redirectTo: ''
  }
];