import { Component, input, output } from '@angular/core';

/** Option d'un `app-toggle-group`. */
export interface ToggleOption<T extends string = string> {
  id: T;
  label: string;
  /** Image affichée avant le libellé (variante `pill`). */
  icon?: string;
}

/**
 * Groupe de boutons à choix unique (`aria-pressed`), composant contrôlé : `value()` est l'option
 * active, `(valueChange)` émet l'option cliquée. Trois habillages :
 * - `joined` : boutons accolés dans un cadre, l'actif rempli à la teinte `--hue` ;
 * - `chips` : boutons séparés, l'actif rempli à la teinte `--hue` ;
 * - `pill` : pilules larges avec icône, l'actif cerclé de la teinte `--hue` (cyan par défaut).
 */
@Component({
  selector: 'app-toggle-group',
  template: `
    <div class="group" [class]="variant()" role="group" [attr.aria-label]="ariaLabel()">
      @for (option of options(); track option.id) {
        <button
          type="button"
          [attr.aria-pressed]="option.id === value()"
          (click)="valueChange.emit(option.id)"
        >
          @if (option.icon) {
            <img [src]="option.icon" alt="" width="22" height="22" />
          }
          {{ option.label }}
        </button>
      }
    </div>
  `,
  styleUrl: './toggle-group.component.css',
})
export class ToggleGroupComponent {
  readonly options = input.required<readonly ToggleOption[]>();
  readonly value = input.required<string>();
  readonly variant = input<'joined' | 'chips' | 'pill'>('joined');
  readonly ariaLabel = input.required<string>();
  readonly valueChange = output<string>();
}
