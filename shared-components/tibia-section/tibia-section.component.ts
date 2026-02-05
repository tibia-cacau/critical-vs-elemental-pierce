import { Component, Input } from '@angular/core';

import { CommonModule } from '@angular/common';

export type SectionVariant = 'info' | 'warning' | 'success' | 'highlight';

@Component({
  selector: 'app-tibia-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tibia-section.component.html',
  styleUrls: ['./tibia-section.component.scss'],
})
export class TibiaSectionComponent {
  @Input() title?: string;
  @Input() variant: SectionVariant = 'info';
  @Input() icon?: string;
}
