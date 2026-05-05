import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionTagComponent } from '../ui/section-tag.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  styleUrl: './how-it-works.component.scss',
  imports: [CommonModule, SectionTagComponent, ScrollAnimateDirective],
  template: `
    <section id="como-funciona" class="bg-green-surface-light py-20 md:py-[88px]">
      <div class="max-w-6xl mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate>
          <app-section-tag text="Como funciona" class="block mb-3"></app-section-tag>
          <h2
            class="font-lufga font-bold tracking-tight text-[#0A0A0A]"
            style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
          >
            Do upload ao alerta, tudo automático
          </h2>
        </div>

        <!-- Steps -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D4D4D0]">
          <div
            *ngFor="let step of steps; let i = index"
            class="relative p-8 overflow-hidden transition-all duration-200"
            [class.bg-white]="step.highlight"
            [class.shadow-lg]="step.highlight"
            [class.bg-green-surface-light]="!step.highlight"
            appScrollAnimate
            [animateDelay]="i * 80"
          >
            <!-- Decorative number -->
            <div
              class="absolute -top-2 -right-2 font-lufga font-extrabold text-5xl leading-none select-none"
              [style.color]="step.highlight ? '#DFF5E9' : '#D4D4D0'"
            >
              {{ step.number }}
            </div>

            <!-- Step pill -->
            <div
              class="inline-flex items-center px-3 py-1 rounded-full mb-5 font-lufga font-semibold text-[10px] uppercase tracking-wider text-white bg-green-primary"
            >
              Passo {{ step.number }}
            </div>

            <h3 class="font-lufga font-semibold text-[#0A0A0A] text-lg mb-3 relative z-10">
              {{ step.title }}
            </h3>
            <p class="font-lufga font-normal text-[#6B6B6B] text-sm leading-relaxed relative z-10">
              {{ step.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HowItWorksComponent {
  steps = [
    {
      number: '01',
      title: 'Faça o upload do CRLV',
      desc: 'Arraste o PDF ou foto do CRLV diretamente na plataforma. Suporta múltiplos arquivos ao mesmo tempo.',
      highlight: true,
    },
    {
      number: '02',
      title: 'A IA lê e extrai tudo',
      desc: 'Em segundos, nossa IA identifica placa, chassi, marca, modelo, ano, cor e data de vencimento.',
      highlight: false,
    },
    {
      number: '03',
      title: 'Revise e confirme',
      desc: 'Verifique os dados extraídos numa interface clara. Edite se necessário e confirme em um clique.',
      highlight: false,
    },
    {
      number: '04',
      title: 'Alertas automáticos',
      desc: 'O sistema envia alertas por e-mail e WhatsApp antes do CRLV vencer. Nunca mais multa por descuido.',
      highlight: false,
    },
  ];
}
