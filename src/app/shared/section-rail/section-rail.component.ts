import { afterNextRender, Component, DestroyRef, inject, input, signal } from '@angular/core';

/** Rubrique suivie par le rail : `id` de la section dans la page, libellé, couleur. */
export interface RailItem {
  id: string;
  label: string;
  color: string;
}

/**
 * Rail de rubriques fixé à gauche (écrans d'au moins 1240 px) : indique la rubrique à l'écran et
 * mène à n'importe quelle autre en un clic (ancre, défilement doux de `html`). La rubrique active
 * est celle qui croise une bande horizontale au milieu de la fenêtre (IntersectionObserver).
 */
@Component({
  selector: 'app-section-rail',
  template: `
    <nav aria-label="Rubriques de la page">
      <ul>
        @for (item of items(); track item.id) {
          <li [class.on]="item.id === active()" [style.--c]="item.color">
            <a
              [href]="'#' + item.id"
              [attr.aria-current]="item.id === active() ? 'location' : null"
              (click)="go($event, item.id)"
              >{{ item.label }}</a
            >
          </li>
        }
      </ul>
    </nav>
  `,
  styles: `
    :host {
      position: fixed;
      left: max(24px, env(safe-area-inset-left, 0px));
      top: 50%;
      transform: translateY(-50%);
      z-index: 5;
      display: none;
      font-family: var(--f-mono);
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4a5666;
    }
    @media (min-width: 1240px) {
      :host {
        display: flex;
      }
    }
    ul {
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    li {
      list-style: none;
    }
    a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-block: 3px;
      color: inherit;
      text-decoration: none;
      transition: color 0.3s;
    }
    a:hover,
    a:focus-visible {
      color: #a9b6c4;
    }
    a:focus-visible {
      outline: 1px solid var(--c);
      outline-offset: 4px;
    }
    a::before {
      content: '';
      width: 14px;
      height: 2px;
      background: currentColor;
      transition:
        width 0.3s,
        background 0.3s;
    }
    li.on a {
      color: var(--c);
    }
    a:hover::before {
      width: 22px;
    }
    li.on a::before {
      width: 30px;
      background: var(--c);
      box-shadow: 0 0 10px var(--c);
    }
  `,
})
export class SectionRailComponent {
  readonly items = input.required<readonly RailItem[]>();
  protected readonly active = signal<string | null>(null);

  /** Défile jusqu'à la rubrique sans recharger la route ; l'ancre reste dans l'adresse. */
  protected go(event: MouseEvent, id: string): void {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({ block: 'start' });
    history.replaceState(history.state, '', '#' + id);
    this.active.set(id);
  }

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.active.set(entry.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const item of this.items()) {
        const section = document.getElementById(item.id);
        if (section) observer.observe(section);
      }
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
