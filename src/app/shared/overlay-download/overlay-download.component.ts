import { Component, inject, OnInit, signal } from '@angular/core';
import { APP_LOGO, OS_LOGOS } from '../../core/data/site-assets.data';
import {
  OverlayReleaseService,
  type OverlayPlatform,
} from '../../core/services/overlay-release.service';
import { CopyCommandComponent } from '../copy-command/copy-command.component';
import { ToggleGroupComponent, type ToggleOption } from '../toggle-group/toggle-group.component';

/**
 * Carte de téléchargement de l'overlay : choix du système (présélectionné d'après le navigateur),
 * bouton de téléchargement direct (Windows) ou commande d'installation (Linux), dernière version
 * publiée et lien vers ses nouveautés. Version et tailles viennent de `OverlayReleaseService`.
 */
@Component({
  selector: 'app-overlay-download',
  imports: [CopyCommandComponent, ToggleGroupComponent],
  templateUrl: './overlay-download.component.html',
  styleUrl: './overlay-download.component.css',
})
export class OverlayDownloadComponent implements OnInit {
  protected readonly release = inject(OverlayReleaseService);
  protected readonly logo = APP_LOGO;

  protected readonly platforms: readonly ToggleOption<OverlayPlatform>[] = [
    { id: 'windows', label: 'Windows', icon: OS_LOGOS.windows },
    { id: 'linux', label: 'Linux', icon: OS_LOGOS.linux },
  ];

  protected readonly platform = signal<OverlayPlatform>(
    this.release.clientOs === 'linux' ? 'linux' : 'windows',
  );

  ngOnInit(): void {
    void this.release.loadRelease();
  }

  protected selectPlatform(id: string): void {
    if (id === 'windows' || id === 'linux') this.platform.set(id);
  }
}
