import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { SectionTagComponent } from '../ui/section-tag.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-screenshots',
  standalone: true,
  styleUrl: './screenshots.component.scss',
  imports: [CommonModule, LucideAngularModule, SectionTagComponent, ScrollAnimateDirective],
  template: `
    <section id="sistema" class="bg-green-surface-light py-20 md:py-[88px] overflow-hidden">
      <div class="max-w-6xl mx-auto px-6">
        <!-- Header -->
        <div class="text-center mb-14" appScrollAnimate>
          <app-section-tag text="Preview do sistema" class="block mb-3"></app-section-tag>
          <h2
            class="font-lufga font-bold tracking-tight text-[#0A0A0A]"
            style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
          >
            Interface feita para o dia a dia
          </h2>
          <p class="font-lufga font-normal text-[#6B6B6B] text-base mt-4 max-w-xl mx-auto">
            Simples, rápida e sem treinamento necessário. Sua equipe opera desde o primeiro dia.
          </p>
        </div>

        <!-- Screenshot principal -->
        <div class="relative mb-4" appScrollAnimate [animateDelay]="80">
          <div class="screenshot-main rounded-2xl overflow-hidden shadow-xl border border-green-light/30 bg-white">
            <!-- Barra de navegador -->
            <div class="browser-bar flex items-center gap-2 px-4 py-3 border-b border-[#EDEDED]">
              <span class="w-3 h-3 rounded-full bg-[#FF5F56]"></span>
              <span class="w-3 h-3 rounded-full bg-[#FFBD2E]"></span>
              <span class="w-3 h-3 rounded-full bg-[#27C93F]"></span>
              <div
                class="flex-1 mx-4 h-7 rounded-lg flex items-center justify-center"
                style="background: #F5F5F5;"
              >
                <span class="font-lufga text-xs text-[#6B6B6B]">app.autofrota.com.br/dashboard</span>
              </div>
            </div>

            <!-- Área de placeholder para screenshot principal -->
            <div class="screenshot-placeholder-main flex flex-col items-center justify-center gap-4 py-24 bg-green-surface-light/40">
              <div
                class="w-16 h-16 rounded-2xl flex items-center justify-center"
                style="background: rgba(43,191,106,0.15);"
              >
                <lucide-angular name="monitor" [size]="28" color="#2BBF6A"></lucide-angular>
              </div>
              <p class="font-lufga font-semibold text-[#0A0A0A] text-base">Dashboard principal</p>
              <p class="font-lufga text-sm text-[#6B6B6B]">Substitua por um screenshot real do sistema</p>
            </div>
          </div>

          <!-- Badge flutuante -->
          <div
            class="absolute -bottom-4 -right-2 md:right-8 hidden sm:flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-lg"
            style="border: 1px solid #EDEDED;"
          >
            <div class="w-8 h-8 rounded-xl bg-green-primary flex items-center justify-center">
              <lucide-angular name="trending-up" [size]="16" color="white"></lucide-angular>
            </div>
            <div>
              <p class="font-lufga font-semibold text-[#0A0A0A] text-xs leading-tight">+240 veículos</p>
              <p class="font-lufga text-[10px] text-[#6B6B6B]">gerenciados hoje</p>
            </div>
          </div>
        </div>

        <!-- Grid de screenshots menores -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div
            *ngFor="let screen of screens; let i = index"
            class="rounded-xl overflow-hidden border shadow-sm bg-white"
            style="border-color: #EDEDED;"
            appScrollAnimate
            [animateDelay]="(i + 1) * 80"
          >
            <!-- Mini barra -->
            <div class="flex items-center gap-1.5 px-3 py-2 border-b" style="border-color: #EDEDED;">
              <span class="w-2 h-2 rounded-full bg-[#EDEDED]"></span>
              <span class="w-2 h-2 rounded-full bg-[#EDEDED]"></span>
              <span class="w-2 h-2 rounded-full bg-[#EDEDED]"></span>
              <div class="flex-1 mx-2 h-5 rounded bg-[#F5F5F5] flex items-center justify-center">
                <span class="font-lufga text-[9px] text-[#6B6B6B]">{{ screen.url }}</span>
              </div>
            </div>

            <!-- Placeholder -->
            <div class="screenshot-placeholder-small flex flex-col items-center justify-center gap-2 py-10">
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center"
                style="background: rgba(43,191,106,0.12);"
              >
                <lucide-angular [name]="screen.icon" [size]="18" color="#2BBF6A"></lucide-angular>
              </div>
              <p class="font-lufga font-semibold text-[#0A0A0A] text-sm">{{ screen.label }}</p>
              <p class="font-lufga text-[11px] text-[#6B6B6B] text-center px-4">{{ screen.hint }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ScreenshotsComponent {
  screens = [
    {
      icon: 'upload-cloud',
      label: 'Upload de CRLV',
      url: '/upload',
      hint: 'Screenshot do fluxo de upload',
    },
    {
      icon: 'bell',
      label: 'Central de alertas',
      url: '/alertas',
      hint: 'Screenshot dos alertas de vencimento',
    },
    {
      icon: 'file-text',
      label: 'Detalhe do veículo',
      url: '/veiculo/123',
      hint: 'Screenshot da ficha do veículo',
    },
  ];
}
