import { Component, OnInit } from '@angular/core';
import {
  CriticalBuildRequest,
  DamageComparisonRequest,
  DamageComparisonResponse,
  KilledMonster,
  Monster,
  PierceBuildRequest,
  SessionData,
} from '../../models/damage-calculator.model';

import { DamageCalculatorApiService } from '../../services/damage-calculator-api.service';

@Component({
  selector: 'app-calculator-form',
  templateUrl: './calculator-form.component.html',
  styleUrls: ['./calculator-form.component.scss'],
})
export class CalculatorFormComponent implements OnInit {
  // Dano base fixo (usado internamente para cálculos comparativos)
  readonly baseDamage: number = 1000;

  // Composição Elemental (% de cada tipo de dano)
  physicalPercent: number = 100;
  firePercent: number = 0;
  icePercent: number = 0;
  earthPercent: number = 0;
  energyPercent: number = 0;
  holyPercent: number = 0;
  deathPercent: number = 0;

  // Build de Critical
  baseCritChance: number = 12.0;
  criticalDamage: number = 72.0;
  legsTier: number = 0;
  bootsTier: number = 0;
  hitsPerHour: number = 3600;

  // Build de Pierce
  physicalPierce: number = 0;
  firePierce: number = 0;
  icePierce: number = 0;
  earthPierce: number = 0;
  energyPierce: number = 0;
  holyPierce: number = 0;
  deathPierce: number = 0;
  armorPenetration: number = 0;

  // Monstros
  allMonsters: Monster[] = [];
  selectedMonsters: Monster[] = [];
  monsterSearch: string = '';
  filteredMonsters: Monster[] = [];

  // Session Parser
  sessionText: string = '';
  sessionData: SessionData | null = null;
  isParsingSession: boolean = false;
  useSessionMode: boolean = true;
  private sessionParseTimeout: any = null;

  // Resultados
  comparisonResult: DamageComparisonResponse | null = null;
  isCalculating: boolean = false;
  errorMessage: string = '';

  // UI Controls
  showMonsterSelector: boolean = false;

  constructor(private apiService: DamageCalculatorApiService) {}

  ngOnInit(): void {
    // Não carregar todos os monstros inicialmente
    // this.loadMonsters();
  }

  getTotalElementalPercent(): number {
    return (
      this.physicalPercent +
      this.firePercent +
      this.icePercent +
      this.earthPercent +
      this.energyPercent +
      this.holyPercent +
      this.deathPercent
    );
  }

  loadMonsters(): void {
    // Removido carregamento inicial para evitar trazer muitos dados
  }

  searchMonsters(): void {
    if (this.monsterSearch.trim().length < 3) {
      this.filteredMonsters = [];
      return;
    }

    this.apiService.searchMonsters(this.monsterSearch.trim()).subscribe({
      next: (monsters) => {
        this.filteredMonsters = monsters;
      },
      error: (error) => {
        console.error('Error searching monsters:', error);
      },
    });
  }

  filterMonsters(): void {
    this.searchMonsters();
  }

  toggleMonsterSelector(): void {
    this.showMonsterSelector = !this.showMonsterSelector;
  }

  toggleMonster(monster: Monster): void {
    const index = this.selectedMonsters.findIndex((m) => m.id === monster.id);
    if (index >= 0) {
      this.selectedMonsters.splice(index, 1);
    } else {
      this.selectedMonsters.push(monster);
    }
  }

  isMonsterSelected(monster: Monster): boolean {
    return this.selectedMonsters.some((m) => m.id === monster.id);
  }

  removeMonster(monster: Monster): void {
    const index = this.selectedMonsters.findIndex((m) => m.id === monster.id);
    if (index >= 0) {
      this.selectedMonsters.splice(index, 1);
    }
  }

  toggleSessionMode(): void {
    this.useSessionMode = !this.useSessionMode;
    if (!this.useSessionMode) {
      this.sessionText = '';
      this.sessionData = null;
    }
  }

  onSessionTextChange(): void {
    // Clear previous timeout
    if (this.sessionParseTimeout) {
      clearTimeout(this.sessionParseTimeout);
    }

    // Reset data
    this.sessionData = null;
    this.selectedMonsters = [];

    // Auto-parse after 500ms if text has minimum length
    if (this.sessionText.trim().length > 20) {
      this.sessionParseTimeout = setTimeout(() => {
        this.parseSession();
      }, 500);
    }
  }

  parseSession(): void {
    if (!this.sessionText.trim()) {
      alert('Cole o texto da sessão do Tibia!');
      return;
    }

    this.isParsingSession = true;
    this.errorMessage = '';

    const sessionData = this.extractSessionData(this.sessionText);

    if (sessionData.killedMonsters.length === 0) {
      this.errorMessage = 'Nenhum monstro encontrado no texto da sessão.';
      this.isParsingSession = false;
      return;
    }

    // Buscar monstros no backend
    const monsterNames = sessionData.killedMonsters.map((km) => km.name);

    this.apiService.getMonstersByNames(monsterNames).subscribe({
      next: (monsters) => {
        // Associar monstros encontrados com as quantidades
        sessionData.killedMonsters.forEach((killed) => {
          const found = monsters.find(
            (m) => m.name.toLowerCase() === killed.name.toLowerCase(),
          );
          if (found) {
            killed.monster = found;
          }
        });

        // Filtrar apenas monstros encontrados
        this.selectedMonsters = sessionData.killedMonsters
          .filter((km) => km.monster)
          .map((km) => km.monster!);

        this.sessionData = sessionData;
        this.isParsingSession = false;

        if (this.selectedMonsters.length === 0) {
          this.errorMessage =
            'Nenhum monstro da sessão foi encontrado no banco de dados.';
        } else if (
          this.selectedMonsters.length < sessionData.killedMonsters.length
        ) {
          const notFound = sessionData.killedMonsters.filter(
            (km) => !km.monster,
          );
          console.warn(
            'Monstros não encontrados:',
            notFound.map((km) => km.name),
          );
        }
      },
      error: (error) => {
        console.error('Error fetching monsters:', error);
        this.errorMessage =
          'Erro ao buscar monstros. Verifique se o backend está rodando.';
        this.isParsingSession = false;
      },
    });
  }

  private extractSessionData(text: string): SessionData {
    const sessionData: SessionData = {
      killedMonsters: [],
    };

    // Parse session date/time
    const datePattern = /From ([^,]+, [^\s]+) to ([^,]+, [^\s]+)/;
    const dateMatch = text.match(datePattern);
    if (dateMatch) {
      sessionData.sessionStart = dateMatch[1];
      sessionData.sessionEnd = dateMatch[2];
    }

    // Parse duration
    const durationPattern = /Session: ([\d:]+h?)/;
    const durationMatch = text.match(durationPattern);
    if (durationMatch) {
      sessionData.duration = durationMatch[1];
    }

    // Parse killed monsters (format: "251x darklight striker")
    const monsterPattern = /\s+(\d+)x\s+(.+?)(?=\s+\d+x|\s*$)/gm;
    let match;

    while ((match = monsterPattern.exec(text)) !== null) {
      const quantity = parseInt(match[1], 10);
      const name = match[2].trim();

      if (quantity && name) {
        sessionData.killedMonsters.push({
          name: name,
          quantity: quantity,
        });
      }
    }

    return sessionData;
  }

  getTotalKills(): number {
    return (
      this.sessionData?.killedMonsters.reduce(
        (sum, km) => sum + km.quantity,
        0,
      ) || 0
    );
  }

  calculate(): void {
    if (this.selectedMonsters.length === 0) {
      alert('Selecione pelo menos um monstro para comparar!');
      return;
    }

    const elementalPierce: { [key: string]: number } = {};
    if (this.physicalPierce > 0)
      elementalPierce['physical'] = this.physicalPierce;
    if (this.firePierce > 0) elementalPierce['fire'] = this.firePierce;
    if (this.icePierce > 0) elementalPierce['ice'] = this.icePierce;
    if (this.earthPierce > 0) elementalPierce['earth'] = this.earthPierce;
    if (this.energyPierce > 0) elementalPierce['energy'] = this.energyPierce;
    if (this.holyPierce > 0) elementalPierce['holy'] = this.holyPierce;
    if (this.deathPierce > 0) elementalPierce['death'] = this.deathPierce;

    const criticalBuild: CriticalBuildRequest = {
      baseCritChance: this.baseCritChance,
      criticalDamage: this.criticalDamage,
      legsTier: this.legsTier,
      bootsTier: this.bootsTier,
      hitsPerHour: this.hitsPerHour,
    };

    const pierceBuild: PierceBuildRequest = {
      elementalPierce: elementalPierce,
      armorPenetration: this.armorPenetration,
    };

    const elementalComposition: { [key: string]: number } = {};
    if (this.physicalPercent > 0)
      elementalComposition['physical'] = this.physicalPercent;
    if (this.firePercent > 0) elementalComposition['fire'] = this.firePercent;
    if (this.icePercent > 0) elementalComposition['ice'] = this.icePercent;
    if (this.earthPercent > 0)
      elementalComposition['earth'] = this.earthPercent;
    if (this.energyPercent > 0)
      elementalComposition['energy'] = this.energyPercent;
    if (this.holyPercent > 0) elementalComposition['holy'] = this.holyPercent;
    if (this.deathPercent > 0)
      elementalComposition['death'] = this.deathPercent;

    // Construir mapa de quantidades se estiver em modo sessão
    const monsterQuantities: { [monsterId: number]: number } = {};
    if (this.useSessionMode && this.sessionData) {
      this.sessionData.killedMonsters.forEach((km) => {
        if (km.monster) {
          monsterQuantities[km.monster.id] = km.quantity;
        }
      });
    }

    const request: DamageComparisonRequest = {
      baseDamage: this.baseDamage,
      elementalComposition: elementalComposition,
      criticalBuild: criticalBuild,
      pierceBuild: pierceBuild,
      monsterIds: this.selectedMonsters.map((m) => m.id),
      monsterQuantities:
        Object.keys(monsterQuantities).length > 0
          ? monsterQuantities
          : undefined,
    };

    this.isCalculating = true;
    this.errorMessage = '';

    this.apiService.compareBuilds(request).subscribe({
      next: (response) => {
        this.comparisonResult = response;
        this.isCalculating = false;
      },
      error: (error) => {
        console.error('Error calculating comparison:', error);
        this.errorMessage =
          'Erro ao calcular comparação. Verifique se o backend está rodando.';
        this.isCalculating = false;
      },
    });
  }

  onInputChange(): void {
    // Auto-calculate when inputs change if we have results already
    if (this.comparisonResult && this.selectedMonsters.length > 0) {
      this.calculate();
    }
  }

  // TrackBy functions for better performance
  trackByMonsterId(index: number, monster: Monster): number {
    return monster.id;
  }

  trackByKilledMonster(index: number, km: KilledMonster): string {
    return km.name;
  }

  trackByResultMonster(index: number, item: any): number {
    return item.monsterId;
  }

  getRecommendationClass(): string {
    if (!this.comparisonResult) return 'equal';
    const rec = this.comparisonResult.recommendation.toLowerCase();
    if (rec.includes('pierce')) return 'pierce';
    if (rec.includes('critical')) return 'critical';
    return 'equal';
  }

  getRecommendationImage(): string {
    const recClass = this.getRecommendationClass();
    if (recClass === 'pierce')
      return '/assets/images/Proficiency_Type_Element_Pierce_Energy.gif';
    if (recClass === 'critical')
      return '/assets/images/Critical_Hit_Effect.gif';
    return '';
  }
}
