import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OverlayReleaseService } from '../../core/services/overlay-release.service';
import { OverlayBrandComponent } from '../overlay-brand/overlay-brand.component';

/** En-tête de toutes les pages : marque (lien vers l'accueil) et dernière version publiée. */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, OverlayBrandComponent],
  template: `
    <header class="top">
      <div class="wrap">
        <a routerLink="/" class="home" aria-label="Wakfu Companion Overlay, accueil">
          <app-overlay-brand />
        </a>
        <span class="top-meta"
          ><b>●</b>
          @if (release.shortVersion(); as version) {
            {{ version }} ·
          }
          Windows · Linux · gratuit</span
        >
      </div>
    </header>
  `,
  styles: `
    .top {
      position: relative;
      padding-block: 22px;
      border-bottom: 1px solid var(--line);
    }
    .wrap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .home {
      --brand-size: 17px;
      display: inline-flex;
      text-decoration: none;
    }
    .top-meta {
      font-family: var(--f-mono);
      font-size: 12px;
      color: var(--muted);
    }
    .top-meta b {
      color: var(--leaf);
      font-weight: 600;
    }
  `,
})
export class SiteHeaderComponent implements OnInit {
  protected readonly release = inject(OverlayReleaseService);

  ngOnInit(): void {
    void this.release.loadRelease();
  }
}
