import { Routes } from '@angular/router';

/** Préfixes de langue de l'ancien site (`/fr/...`, `/en/...`) : le site n'existe plus qu'en
 * français, sans préfixe. */
const LEGACY_LOCALES = ['fr', 'en', 'es', 'pt'];

/** Les pages légales de l'ancien site, sous préfixe de langue, gardent leur adresse sans préfixe. */
const LEGAL_PATHS = ['legal-notice', 'privacy-policy', 'terms-of-service'];

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Wakfu Companion Overlay — compteur de dégâts, butin et historique par-dessus Wakfu',
    loadComponent: () =>
      import('./features/landing/landing.component').then((m) => m.LandingComponent),
  },
  {
    path: 'legal-notice',
    title: 'Mentions légales — Wakfu Companion',
    loadComponent: () =>
      import('./features/legal/legal-notice.component').then((m) => m.LegalNoticeComponent),
  },
  {
    path: 'privacy-policy',
    title: 'Politique de confidentialité — Wakfu Companion',
    loadComponent: () =>
      import('./features/legal/privacy-policy.component').then((m) => m.PrivacyPolicyComponent),
  },
  {
    path: 'terms-of-service',
    title: "Conditions d'utilisation — Wakfu Companion",
    loadComponent: () =>
      import('./features/legal/terms-of-service.component').then((m) => m.TermsOfServiceComponent),
  },
  {
    // Ouverte par l'overlay (`/pair?code=`) pour récupérer l'historique d'un ancien compte.
    path: 'pair',
    title: 'Récupérer votre historique — Wakfu Companion',
    loadComponent: () =>
      import('./features/native-pair/native-pair.component').then((m) => m.NativePairComponent),
  },
  ...LEGACY_LOCALES.map((locale) => ({
    path: locale,
    children: [
      ...LEGAL_PATHS.map((page) => ({ path: page, redirectTo: `/${page}` })),
      { path: '**', redirectTo: '/' },
    ],
  })),
  { path: '**', redirectTo: '' },
];
