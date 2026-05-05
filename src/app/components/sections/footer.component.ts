import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  styleUrl: './footer.component.scss',
  imports: [CommonModule],
  template: `
    <footer class="bg-green-surface-dark py-6" style="border-top: 1px solid rgba(255,255,255,0.06);">
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <!-- Links -->
          <nav class="flex flex-wrap items-center justify-center gap-6">
            <a
              *ngFor="let link of links"
              [href]="link.href"
              class="font-lufga font-normal text-sm transition-colors duration-200"
              style="color: rgba(255,255,255,0.35);"
              onmouseover="this.style.color='rgba(255,255,255,0.7)'"
              onmouseout="this.style.color='rgba(255,255,255,0.35)'"
            >
              {{ link.label }}
            </a>
          </nav>

          <!-- Copyright -->
          <p
            class="font-lufga font-normal text-sm"
            style="color: rgba(255,255,255,0.35);"
          >
            © {{ year }} Vault
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  year = new Date().getFullYear();

  links = [
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Funcionalidades', href: '#funcionalidades' },
    { label: 'Planos', href: '#planos' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Privacidade', href: '#' },
    { label: 'Termos', href: '#' },
  ];
}
