import { Component, Input } from '@angular/core';

import { DamageComparisonResponse } from '../../models/damage-calculator.model';

@Component({
  selector: 'app-results-display',
  templateUrl: './results-display.component.html',
  styleUrls: ['./results-display.component.scss'],
})
export class ResultsDisplayComponent {
  @Input() results: DamageComparisonResponse | null = null;
  @Input() useSessionMode: boolean = false;

  trackByMonsterId(index: number, comparison: any): number {
    return comparison.monsterId;
  }
}
