import { Component, ElementRef, input, OnDestroy, signal, viewChild } from '@angular/core';

/** Délai d'affichage de « Copié » avant le retour à « Copier ». */
const COPIED_FEEDBACK_MS = 1600;

/**
 * Commande à coller dans un terminal, avec un bouton « Copier ». Sans accès au presse-papiers
 * (contexte non sécurisé, refus du navigateur), la commande est sélectionnée pour un Ctrl+C.
 */
@Component({
  selector: 'app-copy-command',
  template: `
    <code #code>{{ command() }}</code>
    <button type="button" (click)="copy()">{{ copied() ? 'Copié' : 'Copier' }}</button>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 10px 10px 14px;
      background: #05070a;
      border: 1px solid #263140;
      min-width: 0;
    }
    code {
      flex: 1;
      min-width: 0;
      overflow-x: auto;
      white-space: nowrap;
      font-family: var(--f-mono);
      font-size: 0.86rem;
      color: #d8f6ff;
    }
    button {
      flex: none;
      padding: 6px 12px;
      background: #141a22;
      color: var(--fg);
      border: 1px solid #2a3442;
      cursor: pointer;
      font-family: var(--f-body);
      font-size: 0.85rem;
    }
  `,
})
export class CopyCommandComponent implements OnDestroy {
  readonly command = input.required<string>();
  protected readonly copied = signal(false);
  private readonly code = viewChild.required<ElementRef<HTMLElement>>('code');
  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.timer !== null) clearTimeout(this.timer);
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.command());
      this.copied.set(true);
      if (this.timer !== null) clearTimeout(this.timer);
      this.timer = setTimeout(() => this.copied.set(false), COPIED_FEEDBACK_MS);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(this.code().nativeElement);
      const selection = getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }
}
