import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-tag',
  standalone: true,
  styleUrl: './section-tag.component.scss',
  template: `
    <span class="font-lufga font-semibold text-[10px] uppercase tracking-[0.1em] text-green-primary">
      {{ text }}
    </span>
  `,
})
export class SectionTagComponent {
  @Input() text = '';
}
