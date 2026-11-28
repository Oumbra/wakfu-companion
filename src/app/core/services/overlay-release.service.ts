import { computed, inject, Injectable, signal } from '@angular/core';
import { ApiClientService } from '../api/api-client.service';
import { detectClientOs, type ClientOs } from '../utils/client-os.util';

/** Plateformes pour lesquelles l'overlay de bureau est publié. */
export type OverlayPlatform = 'windows' | 'linux';

/** Réponse de `GET /api/v1/overlay/latest` (`server/overlay/release.ts::OverlayReleaseSummary`). */
export interface OverlayReleaseSummary {
  version: string;
  publishedAt: string | null;
  notesUrl: string | null;
  platforms: Partial<Record<OverlayPlatform, { size: number; installedSize: number }>>;
}

/** Script d'installation Linux, fichier statique du site (`public/overlay/install-linux.sh`). */
const LINUX_INSTALL_SCRIPT_PATH = '/overlay/install-linux.sh';

const BYTES_PER_MB = 1024 * 1024;

/**
 * Dernière version publiée de l'overlay (lue côté serveur dans le manifeste des Releases GitHub,
 * voir `functions/api/v1/overlay/latest.ts`) et liens de téléchargement.
 *
 * Le binaire n'est jamais chargé par un `fetch` : le bouton est un lien vers
 * `/api/v1/overlay/download/{plateforme}`, que le navigateur télécharge directement.
 */
@Injectable({ providedIn: 'root' })
export class OverlayReleaseService {
  private readonly api = inject(ApiClientService);

  /** Système détecté au chargement de la page. */
  readonly clientOs: ClientOs = detectClientOs(
    navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } },
  );

  readonly release = signal<OverlayReleaseSummary | null>(null);
  readonly releaseState = signal<'idle' | 'loading' | 'ready' | 'error'>('idle');

  /** « v0.141.3 », ou `null` tant que la version n'est pas connue. */
  readonly shortVersion = computed(() => {
    const release = this.release();
    return release ? `v${release.version}` : null;
  });

  /** « Version 0.141.3 du 28 novembre 2026 », ou `null` tant que la version n'est pas connue. */
  readonly versionLabel = computed(() => {
    const release = this.release();
    if (!release) return null;
    const date = release.publishedAt
      ? new Date(release.publishedAt).toLocaleDateString('fr-FR', { dateStyle: 'long' })
      : null;
    return `Version ${release.version}${date ? ` du ${date}` : ''}`;
  });

  readonly linuxInstallScriptPath = LINUX_INSTALL_SCRIPT_PATH;

  /** Commande à coller dans un terminal Linux (origine courante : preview comme production). */
  readonly linuxInstallCommand = `curl -fsSL ${location.origin}${LINUX_INSTALL_SCRIPT_PATH} | sh`;

  downloadUrl(platform: OverlayPlatform): string {
    return `/api/v1/overlay/download/${platform}`;
  }

  /** Taille une fois installé, en mégaoctets arrondis (« 30 Mo »), ou `null` si inconnue. */
  installedSize(platform: OverlayPlatform): string | null {
    const bytes = this.release()?.platforms[platform]?.installedSize;
    return bytes ? `${Math.round(bytes / BYTES_PER_MB)} Mo` : null;
  }

  /** Charge la dernière version publiée (une seule fois ; réessaie après un échec). */
  async loadRelease(): Promise<void> {
    const state = this.releaseState();
    if (state === 'loading' || state === 'ready') return;
    this.releaseState.set('loading');
    const result = await this.api.getJson<OverlayReleaseSummary>('/overlay/latest', {
      retries: 1,
    });
    if (result.ok) {
      this.release.set(result.data);
      this.releaseState.set('ready');
    } else {
      this.releaseState.set('error');
    }
  }
}
