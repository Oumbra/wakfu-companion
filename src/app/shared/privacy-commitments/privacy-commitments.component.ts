import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Pastille « Vie privée : nos engagements » du pied de page : un bouton qui déplie, au-dessus de
 * lui, le résumé des engagements et un lien vers la politique de confidentialité. Se referme au
 * clic ailleurs et sur Échap.
 */
@Component({
  selector: 'app-privacy-commitments',
  imports: [RouterLink],
  templateUrl: './privacy-commitments.component.html',
  styleUrl: './privacy-commitments.component.css',
})
export class PrivacyCommitmentsComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((value) => !value);
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.open.set(false);
  }
}
