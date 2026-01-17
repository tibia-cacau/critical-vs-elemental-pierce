import { Component, EventEmitter, Input, Output } from '@angular/core';

interface PierceElement {
  elementType: string;
  pierceValue: number;
}

@Component({
  selector: 'app-pierce-build-section',
  templateUrl: './pierce-build-section.component.html',
  styleUrls: ['./pierce-build-section.component.scss'],
})
export class PierceBuildSectionComponent {
  // Elemental Composition
  @Input() piercePhysicalPercent: number = 100;
  @Input() pierceFirePercent: number = 0;
  @Input() pierceIcePercent: number = 0;
  @Input() pierceEarthPercent: number = 0;
  @Input() pierceEnergyPercent: number = 0;
  @Input() pierceHolyPercent: number = 0;
  @Input() pierceDeathPercent: number = 0;

  @Output() piercePhysicalPercentChange = new EventEmitter<number>();
  @Output() pierceFirePercentChange = new EventEmitter<number>();
  @Output() pierceIcePercentChange = new EventEmitter<number>();
  @Output() pierceEarthPercentChange = new EventEmitter<number>();
  @Output() pierceEnergyPercentChange = new EventEmitter<number>();
  @Output() pierceHolyPercentChange = new EventEmitter<number>();
  @Output() pierceDeathPercentChange = new EventEmitter<number>();

  // Dynamic Pierce Array
  @Input() pierces: PierceElement[] = [
    { elementType: 'physical', pierceValue: 0 },
  ];
  @Output() piercesChange = new EventEmitter<PierceElement[]>();

  // Armor Penetration
  @Input() armorPenetration: number = 0;
  @Output() armorPenetrationChange = new EventEmitter<number>();

  // Hybrid Critical Stats
  @Input() pierceCritChance: number = 5.0;
  @Input() pierceCritDamage: number = 10.0;

  @Output() pierceCritChanceChange = new EventEmitter<number>();
  @Output() pierceCritDamageChange = new EventEmitter<number>();

  readonly elementTypes = [
    { value: 'physical', label: '⚔️ Physical' },
    { value: 'fire', label: '🔥 Fire' },
    { value: 'ice', label: '❄️ Ice' },
    { value: 'earth', label: '🌿 Earth' },
    { value: 'energy', label: '⚡ Energy' },
    { value: 'holy', label: '✨ Holy' },
    { value: 'death', label: '💀 Death' },
  ];

  getPierceTotalElementalPercent(): number {
    return (
      this.piercePhysicalPercent +
      this.pierceFirePercent +
      this.pierceIcePercent +
      this.pierceEarthPercent +
      this.pierceEnergyPercent +
      this.pierceHolyPercent +
      this.pierceDeathPercent
    );
  }

  addPierce(): void {
    const usedTypes = this.pierces.map((p) => p.elementType);
    const availableType = this.elementTypes.find(
      (et) => !usedTypes.includes(et.value),
    );

    if (availableType) {
      this.pierces.push({ elementType: availableType.value, pierceValue: 0 });
      this.piercesChange.emit(this.pierces);
    }
  }

  removePierce(index: number): void {
    this.pierces.splice(index, 1);
    this.piercesChange.emit(this.pierces);
  }

  getAvailableElementTypes(
    currentType: string,
  ): Array<{ value: string; label: string }> {
    const usedTypes = this.pierces
      .map((p) => p.elementType)
      .filter((t) => t !== currentType);
    return this.elementTypes.filter((et) => !usedTypes.includes(et.value));
  }

  canAddMorePierces(): boolean {
    return this.pierces.length < this.elementTypes.length;
  }

  onPierceChange(): void {
    this.piercesChange.emit(this.pierces);
  }

  trackByIndex(index: number): number {
    return index;
  }
}
