import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { SectionTagComponent } from '../ui/section-tag.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  limit: string;
  features: PlanFeature[];
  featured: boolean;
  ctaLabel: string;
  ctaHref: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  styleUrl: './pricing.component.scss',
  imports: [CommonModule, LucideAngularModule, SectionTagComponent, ScrollAnimateDirective],
  template: `
    <section id="planos" class="bg-green-surface-dark py-20 md:py-[88px] overflow-hidden">
      <div class="max-w-6xl mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate>
          <app-section-tag text="Planos" class="block mb-3 !text-green-light"></app-section-tag>
          <h2
            class="font-lufga font-bold tracking-tight text-white"
            style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
          >
            Preço justo para cada tamanho de concessionária
          </h2>
          <p class="font-lufga font-normal text-base mt-4" style="color: rgba(255,255,255,0.4);">
            Escolha o plano ideal e inicie sua jornada com nossos consultores.
          </p>
        </div>

        <!-- Plans — scroll snap on mobile -->
        <div
          class="flex flex-col lg:grid lg:grid-cols-3 gap-4 overflow-x-auto snap-x snap-mandatory lg:overflow-visible pb-4 lg:pb-0 -mx-6 lg:mx-0 px-6 lg:px-0"
          style="scrollbar-width: none;"
        >
          <div
            *ngFor="let plan of plans; let i = index"
            class="snap-center flex-shrink-0 w-[300px] lg:w-auto rounded-2xl p-8 relative"
            [style.background]="'#0E3D22'"
            [style.border]="plan.featured ? '1px solid #2BBF6A' : '1px solid rgba(255,255,255,0.07)'"
            appScrollAnimate
            [animateDelay]="i * 80"
          >
            <!-- Most popular badge -->
            <div
              *ngIf="plan.featured"
              class="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-green-primary text-white font-lufga font-semibold text-xs px-4 py-1 rounded-full whitespace-nowrap"
            >
              Mais popular
            </div>

            <div class="mb-6">
              <h3 class="font-lufga font-semibold text-white text-lg mb-1">{{ plan.name }}</h3>
              <p class="font-lufga font-normal text-sm" style="color: rgba(255,255,255,0.4);">
                {{ plan.limit }}
              </p>
            </div>

            <div class="mb-8">
              <span class="font-lufga font-bold text-white" style="font-size: 2.25rem; line-height: 1;">
                {{ plan.price }}
              </span>
              <span class="font-lufga font-normal text-sm ml-1" style="color: rgba(255,255,255,0.4);">
                {{ plan.period }}
              </span>
            </div>

            <!-- Features -->
            <ul class="space-y-3 mb-8">
              <li *ngFor="let feature of plan.features" class="flex items-start gap-3">
                <span
                  *ngIf="feature.included"
                  class="mt-0.5 flex-shrink-0"
                  style="color: #2BBF6A;"
                >
                  <lucide-angular name="check" [size]="16"></lucide-angular>
                </span>
                <span
                  *ngIf="!feature.included"
                  class="mt-0.5 flex-shrink-0"
                  style="color: rgba(255,255,255,0.2);"
                >
                  <lucide-angular name="minus" [size]="16"></lucide-angular>
                </span>
                <span
                  class="font-lufga font-normal text-sm"
                  [style.color]="feature.included ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.3)'"
                >
                  {{ feature.text }}
                </span>
              </li>
            </ul>

            <!-- CTA -->
            <a
              [href]="plan.ctaHref"
              class="block text-center font-lufga font-medium text-sm py-3 px-6 rounded-xl transition-colors duration-200"
              [class.bg-green-primary]="plan.featured"
              [class.text-white]="plan.featured"
              [class.hover:bg-green-hover]="plan.featured"
              [style.border]="!plan.featured ? '1px solid #2BBF6A' : 'none'"
              [style.color]="!plan.featured ? '#2BBF6A' : undefined"
              [style.background]="!plan.featured ? 'transparent' : undefined"
            >
              {{ plan.ctaLabel }}
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PricingComponent {
  plans: Plan[] = [
    {
      name: 'Starter',
      price: 'R$ 197',
      period: '/mês',
      limit: 'Até 50 veículos',
      featured: false,
      ctaLabel: 'Assinar agora',
      ctaHref: '#',
      features: [
        { text: 'Extração IA ilimitada', included: true },
        { text: 'Alertas por e-mail', included: true },
        { text: 'Dashboard básico', included: true },
        { text: '2 usuários', included: true },
        { text: 'Relatórios avançados', included: false },
        { text: 'Consulta FIPE', included: false },
      ],
    },
    {
      name: 'Pro',
      price: 'R$ 397',
      period: '/mês',
      limit: 'Até 200 veículos',
      featured: true,
      ctaLabel: 'Assinar agora',
      ctaHref: '#',
      features: [
        { text: 'Extração IA ilimitada', included: true },
        { text: 'Alertas por e-mail e WhatsApp', included: true },
        { text: 'Dashboard completo', included: true },
        { text: '10 usuários', included: true },
        { text: 'Relatórios avançados', included: true },
        { text: 'Consulta FIPE', included: true },
      ],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      limit: 'Multi-filial ilimitado',
      featured: false,
      ctaLabel: 'Falar com vendas',
      ctaHref: '#',
      features: [
        { text: 'Tudo do plano Pro', included: true },
        { text: 'Acesso à API', included: true },
        { text: 'Usuários ilimitados', included: true },
        { text: 'Onboarding dedicado', included: true },
        { text: 'SLA garantido', included: true },
        { text: 'Suporte prioritário', included: true },
      ],
    },
  ];
}
