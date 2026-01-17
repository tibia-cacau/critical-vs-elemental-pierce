import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-critical-build-section',
  templateUrl: './critical-build-section.component.html',
  styleUrls: ['./critical-build-section.component.scss'],
})
export class CriticalBuildSectionComponent {
  // Elemental Composition
  @Input() criticalPhysicalPercent: number = 100;
  @Input() criticalFirePercent: number = 0;
  @Input() criticalIcePercent: number = 0;
  @Input() criticalEarthPercent: number = 0;
  @Input() criticalEnergyPercent: number = 0;
  @Input() criticalHolyPercent: number = 0;
  @Input() criticalDeathPercent: number = 0;

  @Output() criticalPhysicalPercentChange = new EventEmitter<number>();
  @Output() criticalFirePercentChange = new EventEmitter<number>();
  @Output() criticalIcePercentChange = new EventEmitter<number>();
  @Output() criticalEarthPercentChange = new EventEmitter<number>();
  @Output() criticalEnergyPercentChange = new EventEmitter<number>();
  @Output() criticalHolyPercentChange = new EventEmitter<number>();
  @Output() criticalDeathPercentChange = new EventEmitter<number>();

  // Critical Stats
  @Input() baseCritChance: number = 5.0;
  @Input() criticalDamage: number = 10.0;

  @Output() baseCritChanceChange = new EventEmitter<number>();
  @Output() criticalDamageChange = new EventEmitter<number>();

  getCriticalTotalElementalPercent(): number {
    return (
      this.criticalPhysicalPercent +
      this.criticalFirePercent +
      this.criticalIcePercent +
      this.criticalEarthPercent +
      this.criticalEnergyPercent +
      this.criticalHolyPercent +
      this.criticalDeathPercent
    );
  }
}
