import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionTagComponent } from '../ui/section-tag.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  styleUrl: './testimonials.component.scss',
  imports: [CommonModule, SectionTagComponent, ScrollAnimateDirective],
  template: `
    <section id="depoimentos" class="bg-white py-20 md:py-[88px]">
      <div class="max-w-6xl mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate>
          <app-section-tag text="Depoimentos" class="block mb-3"></app-section-tag>
          <h2
            class="font-lufga font-bold tracking-tight text-[#0A0A0A]"
            style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
          >
            Lojistas que pararam de usar planilha
          </h2>
        </div>

        <!-- Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div
            *ngFor="let t of testimonials; let i = index"
            class="relative rounded-2xl p-7 overflow-hidden"
            style="background: #EEFAF3;"
            appScrollAnimate
            [animateDelay]="i * 80"
          >
            <!-- Decorative quote -->
            <div
              class="absolute -top-4 -left-2 font-lufga font-black leading-none select-none pointer-events-none"
              style="font-size: 72px; color: #DFF5E9;"
            >
              "
            </div>

            <!-- Stars -->
            <div class="flex gap-1 mb-5 relative z-10">
              <span *ngFor="let s of [1,2,3,4,5]" class="text-green-primary text-lg">★</span>
            </div>

            <!-- Text -->
            <p class="font-lufga font-normal text-[#0A0A0A] text-base leading-relaxed mb-6 relative z-10">
              "{{ t.text }}"
            </p>

            <!-- Author -->
            <div class="flex items-center gap-3 relative z-10">
              <div
                class="w-10 h-10 rounded-full bg-green-primary flex items-center justify-center flex-shrink-0"
              >
                <span class="font-lufga font-semibold text-white text-sm">{{ t.initials }}</span>
              </div>
              <div>
                <div class="font-lufga font-semibold text-[#0A0A0A] text-sm">{{ t.name }}</div>
                <div class="font-lufga font-normal text-[#6B6B6B] text-xs">{{ t.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TestimonialsComponent {
  testimonials = [
    {
      text: 'Antes gastava 20 minutos por veículo só digitando os dados do CRLV. Agora faço upload e em 3 segundos está tudo pronto. Economizo horas toda semana.',
      name: 'Marcos Rocha',
      role: 'Proprietário · Rocha Veículos, Curitiba',
      initials: 'MR',
    },
    {
      text: 'Tinha um Corolla com CRLV vencido há 2 meses sem ninguém perceber. Quase perdemos a venda. Com o Vault isso simplesmente não acontece mais.',
      name: 'Ana Ferreira',
      role: 'Gerente · Premium Motors, Porto Alegre',
      initials: 'AF',
    },
    {
      text: 'Temos 3 filiais e antes era impossível ter visão consolidada da documentação. Hoje acesso tudo em uma tela e os alertas chegam no meu WhatsApp.',
      name: 'Carlos Souza',
      role: 'Diretor · Grupo Souza Automóveis',
      initials: 'CS',
    },
  ];
}
