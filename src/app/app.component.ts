import { Component, signal } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgFor],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly title = signal('TP Angular RT4');

  readonly navLinks = [
    { path: 'exercises', label: 'Toutes les expériences' },
    { path: 'color-box', label: 'Couleur' },
    { path: 'business-card', label: 'Carte' },
    { path: 'ttc', label: 'TTC' },
    { path: 'cv', label: 'CV' }
  ];
}
