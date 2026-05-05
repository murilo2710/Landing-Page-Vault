import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { SectionTagComponent } from '../ui/section-tag.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-features',
  standalone: true,
  styleUrl: './features.component.scss',
  imports: [CommonModule, LucideAngularModule, SectionTagComponent, ScrollAnimateDirective],
  template: `
    <section id="funcionalidades" class="bg-white py-20 md:py-[88px]">
      <div class="max-w-6xl mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate>
          <app-section-tag text="Funcionalidades" class="block mb-3"></app-section-tag>
          <h2
            class="font-lufga font-bold tracking-tight text-[#0A0A0A]"
            style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
          >
            Tudo que a concessionária precisa em um lugar
          </h2>
        </div>

        <!-- 2x2 grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <!-- Card destaque (dark) -->
          <div
            class="rounded-2xl p-8 bg-green-surface-dark col-span-1 sm:col-span-1 relative overflow-hidden"
            appScrollAnimate
            [animateDelay]="0"
          >
            <!-- Glow -->
            <div
              class="absolute top-0 right-0 w-64 h-64 pointer-events-none"
              style="background: radial-gradient(ellipse at top right, rgba(43,191,106,0.2), transparent);"
            ></div>

            <div class="relative z-10">
              <!-- Icon -->
              <div
                class="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style="background: rgba(43,191,106,0.15);"
              >
                <lucide-angular name="zap" [size]="22" color="#89E2A9"></lucide-angular>
              </div>

              <!-- Pill -->
              <span
                class="inline-flex items-center px-3 py-1 rounded-full font-lufga font-semibold text-[10px] uppercase tracking-wider mb-4"
                style="background: rgba(43,191,106,0.18); color: #89E2A9;"
              >
                Principal diferencial
              </span>

              <h3 class="font-lufga font-semibold text-white text-xl mb-3">Extração por IA</h3>
              <p class="font-lufga font-normal text-sm leading-relaxed" style="color: rgba(255,255,255,0.5);">
                Nossa IA lê o CRLV em PDF ou imagem e extrai automaticamente todos os campos:
                placa, chassi, marca, modelo, ano, cor e data de vencimento — sem digitação,
                sem erro humano.
              </p>
            </div>
          </div>

          <!-- Cards claros -->
          <div
            *ngFor="let feature of lightFeatures; let i = index"
            class="group rounded-2xl p-8 bg-green-surface-light hover:bg-green-disable-light transition-colors duration-200 cursor-default"
            appScrollAnimate
            [animateDelay]="(i + 1) * 80"
          >
            <div
              class="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
              style="background: #DFF5E9;"
            >
              <lucide-angular [name]="feature.icon" [size]="22" color="#2BBF6A"></lucide-angular>
            </div>

            <!-- Feature tag -->
            <span
              class="inline-flex items-center px-3 py-1 rounded-full font-lufga font-semibold text-[10px] uppercase tracking-wider mb-4"
              style="background: #DFF5E9; color: #125A30;"
            >
              {{ feature.tag }}
            </span>

            <h3 class="font-lufga font-semibold text-[#0A0A0A] text-lg mb-3 group-hover:-translate-y-0.5 transition-transform duration-200">
              {{ feature.title }}
            </h3>
            <p class="font-lufga font-normal text-[#6B6B6B] text-sm leading-relaxed">
              {{ feature.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FeaturesComponent {
  lightFeatures = [
    {
      icon: 'bell',
      title: 'Alertas de vencimento',
      tag: 'Automatizado',
      desc: 'Receba notificações por e-mail e WhatsApp 30, 15 e 7 dias antes do CRLV vencer. Nunca mais multa por documento vencido.',
    },
    {
      icon: 'layout-dashboard',
      title: 'Dashboard completo',
      tag: 'Visibilidade',
      desc: 'Veja todo o estoque em uma única tela. Filtre por situação documental, marca, modelo e identifique pendências em segundos.',
    },
    {
      icon: 'users',
      title: 'Múltiplos usuários',
      tag: 'Colaboração',
      desc: 'Adicione sua equipe com diferentes níveis de permissão. Vendedores, gerentes e diretores com acesso sob medida.',
    },
  ];
}
