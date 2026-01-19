import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

import { DamageComparisonResponse } from '../../models/damage-calculator.model';

@Component({
  selector: 'app-results-display',
  templateUrl: './results-display.component.html',
  styleUrls: ['./results-display.component.scss'],
})
export class ResultsDisplayComponent implements OnChanges {
  @Input() results: DamageComparisonResponse | null = null;
  @Input() useSessionMode: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['results'] && changes['results'].currentValue) {
      console.log('Results received in results-display:', this.results);
      console.log('Monster comparisons:', this.results?.monsterComparisons);
    }
  }

  trackByMonsterId(index: number, comparison: any): number {
    return comparison.monsterId;
  }
}
