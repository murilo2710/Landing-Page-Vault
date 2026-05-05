import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, FileText, Clock, LayoutGrid } from 'lucide-angular';
import { SectionTagComponent } from '../ui/section-tag.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-problem',
  standalone: true,
  styleUrl: './problem.component.scss',
  imports: [CommonModule, LucideAngularModule, SectionTagComponent, ScrollAnimateDirective],
  template: `
    <section class="bg-white py-20 md:py-[88px]">
      <div class="max-w-6xl mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-16" appScrollAnimate>
          <app-section-tag text="O problema" class="block mb-3"></app-section-tag>
          <h2
            class="font-lufga font-bold tracking-tight text-[#0A0A0A]"
            style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
          >
            O dia a dia do lojista é travado em burocracia
          </h2>
        </div>

        <!-- Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 scroll-stagger">
          <div
            *ngFor="let item of problems; let i = index; let last = last"
            class="group p-8 hover:bg-green-surface-light transition-colors duration-200 cursor-default scroll-animate"
            [class.border-r]="!last"
            style="border-color: #EDEDED;"
            [style.transition-delay]="(i * 80) + 'ms'"
            appScrollAnimate
            [animateDelay]="i * 80"
          >
            <div
              class="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
              style="background: #DFF5E9;"
            >
              <lucide-angular [name]="item.icon" [size]="22" color="#2BBF6A"></lucide-angular>
            </div>
            <h3 class="font-lufga font-semibold text-[#0A0A0A] text-lg mb-3">
              {{ item.title }}
            </h3>
            <p class="font-lufga font-normal text-[#6B6B6B] text-base leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProblemComponent {
  readonly FileText = FileText;
  readonly Clock = Clock;
  readonly LayoutGrid = LayoutGrid;

  problems = [
    {
      icon: 'file-text',
      title: 'Cadastro manual lento',
      desc: 'Digitar placa, chassi, marca e modelo de cada veículo gasta horas que poderiam estar em vendas.',
    },
    {
      icon: 'clock',
      title: 'CRLV vencendo sem avisar',
      desc: 'Sem alertas automáticos, documentos vencem sem que ninguém perceba — gerando multas e problemas na venda.',
    },
    {
      icon: 'layout-grid',
      title: 'Dados espalhados em planilhas',
      desc: 'Informações em Excel, papel e WhatsApp impossibilitam uma visão centralizada do estoque.',
    },
  ];
}
