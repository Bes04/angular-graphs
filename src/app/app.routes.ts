import { Routes } from '@angular/router';

// App routes - Upload first, then Dashboard
export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/upload', 
    pathMatch: 'full' 
  },
  { 
    path: 'upload', 
    loadComponent: () => import('./features/file-upload/upload/upload').then(m => m.UploadComponent)
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./features/graph-management/dashboard/dashboard').then(m => m.DashboardComponent)
  }
];
