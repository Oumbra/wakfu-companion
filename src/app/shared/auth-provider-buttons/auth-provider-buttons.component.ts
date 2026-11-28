import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { AuthProvider } from '../../core/auth/auth.service';

/**
 * Boutons « Discord » / « Google » du flux de connexion OAuth, avec la mention d'acceptation des
 * CGU et de la politique de confidentialité (information au point de collecte, RGPD art. 13.1 :
 * c'est le moment où l'utilisateur déclenche la transmission de son e-mail). `providerChosen`
 * laisse l'appelant lancer `AuthService.login(...)`.
 */
@Component({
  selector: 'app-auth-provider-buttons',
  imports: [RouterLink],
  templateUrl: './auth-provider-buttons.component.html',
  styleUrl: './auth-provider-buttons.component.css',
})
export class AuthProviderButtonsComponent {
  readonly disabled = input(false);
  readonly providerChosen = output<AuthProvider>();
}
