import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  styleUrl: './navbar.component.scss',
  imports: [CommonModule],
  template: `
    <nav
      class="fixed top-0 left-0 right-0 z-50 font-lufga border-b border-[#EDEDED] transition-all duration-300"
      [style.background]="scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.92)'"
      style="backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);"
    >
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-2">
          <img src="logo-vault.png" alt="Vault" style="height: 160px; width: auto;" />
        </a>

        <!-- Desktop nav links -->
        <div class="hidden md:flex items-center gap-8">
          <a
            *ngFor="let link of navLinks"
            [href]="link.href"
            class="font-lufga font-normal text-sm text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors duration-200"
            [class.nav-link-active]="activeSection === link.id"
          >
            {{ link.label }}
          </a>
        </div>

        <!-- CTA button -->
        <div class="hidden md:flex">
          <a
            href="#planos"
            class="font-lufga font-medium text-sm text-white bg-green-primary hover:bg-green-hover active:bg-green-pressed px-5 py-2.5 rounded-lg transition-colors duration-200"
          >
            Fale conosco
          </a>
        </div>

        <!-- Mobile hamburger -->
        <button
          class="md:hidden flex flex-col gap-[5px] p-2"
          (click)="toggleMobileMenu()"
          aria-label="Menu"
        >
          <span
            class="w-5 h-[2px] bg-[#0A0A0A] rounded-full transition-all duration-300"
            [class.rotate-45]="mobileMenuOpen"
            [class.translate-y-[7px]]="mobileMenuOpen"
          ></span>
          <span
            class="w-5 h-[2px] bg-[#0A0A0A] rounded-full transition-all duration-300"
            [class.opacity-0]="mobileMenuOpen"
          ></span>
          <span
            class="w-5 h-[2px] bg-[#0A0A0A] rounded-full transition-all duration-300"
            [class.-rotate-45]="mobileMenuOpen"
            [class.-translate-y-[7px]]="mobileMenuOpen"
          ></span>
        </button>
      </div>

      <!-- Mobile drawer -->
      <div
        class="md:hidden overflow-hidden transition-all duration-300"
        [style.maxHeight]="mobileMenuOpen ? '300px' : '0'"
      >
        <div class="px-6 pb-6 pt-2 flex flex-col gap-4 border-t border-[#EDEDED]">
          <a
            *ngFor="let link of navLinks"
            [href]="link.href"
            class="font-lufga font-normal text-sm text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors duration-200 py-1"
            (click)="mobileMenuOpen = false"
          >
            {{ link.label }}
          </a>
          <a
            href="#planos"
            class="font-lufga font-medium text-sm text-white bg-green-primary hover:bg-green-hover px-5 py-2.5 rounded-lg transition-colors duration-200 text-center mt-2"
            (click)="mobileMenuOpen = false"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent implements OnInit {
  scrolled = false;
  mobileMenuOpen = false;
  activeSection = '';

  navLinks = [
    { label: 'Como funciona', href: '#como-funciona', id: 'como-funciona' },
    { label: 'Funcionalidades', href: '#funcionalidades', id: 'funcionalidades' },
    { label: 'Planos', href: '#planos', id: 'planos' },
    { label: 'Depoimentos', href: '#depoimentos', id: 'depoimentos' },
  ];

  ngOnInit() {
    this.setupScrollSpy();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 10;
    this.updateActiveSection();
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  private setupScrollSpy() {
    if (typeof window === 'undefined') return;
    this.updateActiveSection();
  }

  private updateActiveSection() {
    const sections = ['como-funciona', 'funcionalidades', 'planos', 'depoimentos'];
    let current = '';

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100) {
          current = id;
        }
      }
    }

    this.activeSection = current;
  }
}
