import { computed, inject, Injectable, signal } from '@angular/core';
import { ApiClientService } from '../api/api-client.service';

/**
 * Connexion au compte, réduite à ce dont la page d'appairage (`/pair`) a besoin pendant la
 * période d'import de l'historique : savoir si une session de navigateur existe, lancer la
 * connexion Discord/Google, et lire le résultat du retour OAuth.
 *
 * Le jeton de session n'est jamais manipulé ici : il vit dans un cookie `httpOnly`.
 */

export type AuthStatus = 'unknown' | 'guest' | 'authenticated';
export type AuthProvider = 'discord' | 'google';

export interface AuthUser {
  id: string;
  email: string | null;
  displayName: string | null;
}

/** Codes d'erreur renvoyés par le callback serveur (`?reason=`), traduits en message. */
export function loginErrorMessage(reason: string | null): string {
  switch (reason) {
    case 'cancelled':
      return 'Connexion annulée.';
    case 'invalid_state':
    case 'provider_mismatch':
      return 'La demande de connexion a expiré ou n’a pas pu être vérifiée. Merci de réessayer.';
    case 'rate_limited':
      return 'Trop de tentatives de connexion. Réessayez dans quelques minutes.';
    case 'email_taken_discord':
      return 'Cette adresse e-mail est déjà utilisée par un compte créé avec Discord. Connectez-vous avec Discord.';
    case 'email_taken_google':
      return 'Cette adresse e-mail est déjà utilisée par un compte créé avec Google. Connectez-vous avec Google.';
    case 'email_taken':
      return 'Cette adresse e-mail est déjà utilisée par un compte créé avec un autre fournisseur.';
    default:
      return 'La connexion a échoué. Merci de réessayer.';
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClientService);

  private readonly _status = signal<AuthStatus>('unknown');
  private readonly _user = signal<AuthUser | null>(null);
  private readonly _error = signal<string | null>(null);

  readonly status = this._status.asReadonly();
  readonly user = this._user.asReadonly();
  /** Message de la dernière erreur de connexion, ou `null`. */
  readonly error = this._error.asReadonly();
  readonly isAuthenticated = computed(() => this._status() === 'authenticated');

  /** Lit le retour OAuth éventuel puis l'utilisateur courant (`GET /auth/me`). */
  async init(): Promise<void> {
    this.consumeLoginOutcome();
    const result = await this.api.getJson<{ user: AuthUser }>('/auth/me', { retries: 0 });
    if (result.ok) {
      this._user.set(result.data.user);
      this._status.set('authenticated');
    } else {
      this._user.set(null);
      this._status.set('guest');
    }
  }

  /**
   * Démarre le flux OAuth par une navigation complète (une redirection de navigateur, pas un
   * `fetch`) ; le serveur ramène ensuite sur `redirectTo`.
   */
  login(provider: AuthProvider, redirectTo: string): void {
    location.assign(`/api/v1/auth/${provider}/start?redirect_to=${encodeURIComponent(redirectTo)}`);
  }

  clearError(): void {
    this._error.set(null);
  }

  /**
   * Lit `?login=ok|error&reason=` posé par le callback OAuth, puis le retire de l'URL : sans ça,
   * un rechargement rejouerait le même message.
   */
  private consumeLoginOutcome(): void {
    const params = new URLSearchParams(location.search);
    const login = params.get('login');
    if (login !== 'ok' && login !== 'error') return;
    if (login === 'error') this._error.set(loginErrorMessage(params.get('reason')));
    for (const key of ['login', 'reason', 'first']) params.delete(key);
    const query = params.toString();
    history.replaceState(
      history.state,
      '',
      `${location.pathname}${query ? `?${query}` : ''}${location.hash}`,
    );
  }
}
