import {
  DamageComparisonRequest,
  DamageComparisonResponse,
  Monster,
  SessionData,
} from '../../models/damage-calculator.model';

import { Component } from '@angular/core';
import { DamageCalculatorApiService } from '../../services/damage-calculator-api.service';

@Component({
  selector: 'app-calculator-form',
  templateUrl: './calculator-form.component.html',
  styleUrls: ['./calculator-form.component.scss'],
})
export class CalculatorFormComponent {
  readonly baseDamage: number = 1000;

  // Monster Selection
  selectedMonsters: Monster[] = [];
  sessionData: SessionData | null = null;
  useSessionMode: boolean = true;

  // Equipment (shared between builds)
  legsTier: number = 0;
  bootsTier: number = 0;
  hitsPerHour: number = 3600;

  // Critical Build
  criticalPhysicalPercent: number = 100;
  criticalFirePercent: number = 0;
  criticalIcePercent: number = 0;
  criticalEarthPercent: number = 0;
  criticalEnergyPercent: number = 0;
  criticalHolyPercent: number = 0;
  criticalDeathPercent: number = 0;
  baseCritChance: number = 5.0;
  criticalDamage: number = 10.0;

  // Pierce Build
  piercePhysicalPercent: number = 100;
  pierceFirePercent: number = 0;
  pierceIcePercent: number = 0;
  pierceEarthPercent: number = 0;
  pierceEnergyPercent: number = 0;
  pierceHolyPercent: number = 0;
  pierceDeathPercent: number = 0;
  pierces: Array<{ elementType: string; pierceValue: number }> = [
    { elementType: 'physical', pierceValue: 0 },
  ];
  armorPenetration: number = 0;
  pierceCritChance: number = 5.0;
  pierceCritDamage: number = 10.0;

  // Results
  comparisonResult: DamageComparisonResponse | null = null;
  isCalculating: boolean = false;
  errorMessage: string = '';

  constructor(private apiService: DamageCalculatorApiService) {}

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

  canCalculate(): boolean {
    return (
      this.selectedMonsters.length > 0 &&
      this.getCriticalTotalElementalPercent() === 100 &&
      this.getPierceTotalElementalPercent() === 100
    );
  }

  getValidationHints(): string[] {
    const hints: string[] = [];

    if (this.selectedMonsters.length === 0) {
      hints.push('Selecione pelo menos um monstro');
    }

    if (this.getCriticalTotalElementalPercent() !== 100) {
      hints.push(
        `Composição elemental do Critical deve somar 100% (atual: ${this.getCriticalTotalElementalPercent()}%)`,
      );
    }

    if (this.getPierceTotalElementalPercent() !== 100) {
      hints.push(
        `Composição elemental do Pierce deve somar 100% (atual: ${this.getPierceTotalElementalPercent()}%)`,
      );
    }

    return hints;
  }

  calculate(): void {
    if (!this.canCalculate()) {
      return;
    }

    this.isCalculating = true;
    this.errorMessage = '';
    this.comparisonResult = null;

    // Build critical composition
    const criticalElementalComposition: { [key: string]: number } = {
      physical: this.criticalPhysicalPercent,
      fire: this.criticalFirePercent,
      ice: this.criticalIcePercent,
      earth: this.criticalEarthPercent,
      energy: this.criticalEnergyPercent,
      holy: this.criticalHolyPercent,
      death: this.criticalDeathPercent,
    };

    // Build pierce composition
    const pierceElementalComposition: { [key: string]: number } = {
      physical: this.piercePhysicalPercent,
      fire: this.pierceFirePercent,
      ice: this.pierceIcePercent,
      earth: this.pierceEarthPercent,
      energy: this.pierceEnergyPercent,
      holy: this.pierceHolyPercent,
      death: this.pierceDeathPercent,
    };

    // Build pierce values
    const elementalPierce: { [key: string]: number } = {};
    this.pierces.forEach((pierce) => {
      elementalPierce[pierce.elementType] = pierce.pierceValue;
    });

    // Build monster quantities (if session mode)
    let monsterQuantities: { [monsterId: number]: number } | undefined;
    if (this.useSessionMode && this.sessionData) {
      monsterQuantities = {};
      this.sessionData.killedMonsters.forEach((km) => {
        if (km.monster) {
          monsterQuantities![km.monster.id] = km.quantity;
        }
      });
    }

    const request: DamageComparisonRequest = {
      baseDamage: this.baseDamage,
      criticalBuild: {
        elementalComposition: criticalElementalComposition,
        baseCritChance: this.baseCritChance,
        criticalDamage: this.criticalDamage,
        legsTier: this.legsTier,
        bootsTier: this.bootsTier,
        hitsPerHour: this.hitsPerHour,
      },
      pierceBuild: {
        elementalComposition: pierceElementalComposition,
        elementalPierce: elementalPierce,
        armorPenetration: this.armorPenetration,
        criticalChance: this.pierceCritChance,
        criticalDamage: this.pierceCritDamage,
        legsTier: this.legsTier,
        bootsTier: this.bootsTier,
        hitsPerHour: this.hitsPerHour,
      },
      monsterIds: this.selectedMonsters.map((m) => m.id),
      monsterQuantities: monsterQuantities,
    };

    this.apiService.compareBuilds(request).subscribe({
      next: (response) => {
        console.log('API Response received:', response);
        console.log(
          'Monster comparisons in response:',
          response.monsterComparisons,
        );
        this.comparisonResult = response;
        this.isCalculating = false;
      },
      error: (err) => {
        this.errorMessage = 'Erro ao calcular. Por favor, tente novamente.';
        console.error('Calculation error:', err);
        this.isCalculating = false;
      },
    });
  }
}
