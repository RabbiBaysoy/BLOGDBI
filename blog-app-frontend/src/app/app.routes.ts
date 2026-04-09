import { Routes } from '@angular/router';
import { Entries } from './entries/entries';
import { CreateEntry } from './create-entry/create-entry';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'entries',
  },
  {
    path: 'entries',
    component: Entries
  },
  {
    path: 'create-entry',
    component: CreateEntry
  }
];
