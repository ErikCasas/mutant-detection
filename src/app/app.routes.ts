import type { Routes } from '@angular/router';
import { MutantDetectorPage } from './features/mutant-detector/mutant-detector-page';

export const routes: Routes = [
  { path: '', component: MutantDetectorPage },
  { path: '**', redirectTo: '' },
];
