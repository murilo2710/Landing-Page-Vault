import { Component } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-cta-final',
  standalone: true,
  styleUrl: './cta-final.component.scss',
  imports: [ScrollAnimateDirective],
  template: `
    <section class="bg-green-primary py-20 md:py-[88px]">
      <div class="max-w-6xl mx-auto px-6 text-center" appScrollAnimate>
        <h2
          class="font-lufga font-bold text-white tracking-tight mb-4"
          style="font-size: clamp(26px, 4vw, 44px); line-height: 1.15;"
        >
          Pronto para transformar sua gestão?
        </h2>
        <p
          class="font-lufga font-normal text-base mb-10"
          style="color: rgba(255,255,255,0.8);"
        >
          Fale com nossos especialistas e descubra como o sistema se encaixa no seu negócio.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contato"
            class="font-lufga font-semibold text-base bg-white hover:bg-green-surface-light text-green-dark px-8 py-3.5 rounded-xl transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Assinar agora
          </a>
          <a
            href="#como-funciona"
            class="font-lufga font-medium text-base px-8 py-3.5 rounded-xl transition-colors duration-200 w-full sm:w-auto text-center"
            style="border: 1px solid rgba(255,255,255,0.5); color: white;"
          >
            Ver como funciona
          </a>
        </div>
      </div>
    </section>
  `,
})
export class CTAFinalComponent {}
