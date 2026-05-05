import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  styleUrl: './hero.component.scss',
  imports: [CommonModule],
  template: `
    <section
      class="relative bg-green-surface-dark overflow-hidden pt-36 pb-20 md:pt-44 md:pb-[88px]"
    >
      <!-- Grid background -->
      <div
        class="pointer-events-none absolute inset-0"
        style="background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 48px 48px;"
      ></div>

      <!-- Glow -->
      <div
        class="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]"
        style="background: radial-gradient(ellipse 600px 400px at center top, rgba(43,191,106,0.15), transparent);"
      ></div>

      <div class="relative max-w-6xl mx-auto px-6 text-center">
        <!-- Badge -->
        <div
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-up delay-0"
          style="background: rgba(43,191,106,0.12); border: 1px solid rgba(43,191,106,0.25);"
        >
          <span class="pulse-dot w-2 h-2 rounded-full bg-green-primary block"></span>
          <span class="font-lufga font-medium text-sm" style="color: #89E2A9;">
            Para concessionárias · 100% web
          </span>
        </div>

        <!-- H1 -->
        <h1
          class="font-lufga font-extrabold tracking-tighter text-white animate-fade-up delay-1"
          style="font-size: clamp(36px, 6vw, 72px); line-height: 1.05;"
        >
          Chega de perder tempo com<br />
          <span class="text-green-primary">planilha manual</span>
        </h1>

        <!-- Subtitle -->
        <p
          class="font-lufga font-light text-lg md:text-xl mt-6 max-w-2xl mx-auto animate-fade-up delay-2"
          style="color: rgba(255,255,255,0.5); line-height: 1.7;"
        >
          Faça upload do CRLV em PDF e nossa IA extrai placa, chassi, vencimento e todos os dados
          em 3 segundos. Alertas automáticos antes do prazo vencer.
        </p>

        <!-- CTAs -->
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-fade-up delay-3"
        >
          <a
            href="#planos"
            class="font-lufga font-medium text-base text-white bg-green-primary hover:bg-green-hover active:bg-green-pressed px-8 py-3.5 rounded-xl transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Falar com um consultor
          </a>
          <a
            href="#como-funciona"
            class="font-lufga font-medium text-base px-8 py-3.5 rounded-xl transition-colors duration-200 w-full sm:w-auto text-center"
            style="border: 1px solid rgba(255,255,255,0.3); color: rgba(255,255,255,0.7);"
          >
            Ver como funciona
          </a>
        </div>

        <!-- Stats bar -->
        <div
          class="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 animate-fade-up delay-4"
          style="border-top: 1px solid rgba(255,255,255,0.08);"
        >
          <div *ngFor="let stat of stats" class="text-center">
            <div class="font-lufga font-bold text-3xl text-white">{{ stat.value }}</div>
            <div
              class="font-lufga font-normal text-sm mt-1"
              style="color: rgba(255,255,255,0.4);"
            >
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  stats = [
    { value: '3 seg', label: 'para extrair dados do CRLV' },
    { value: '−90%', label: 'de tempo em cadastro manual' },
    { value: '0', label: 'documentos vencidos sem aviso' },
  ];
}
