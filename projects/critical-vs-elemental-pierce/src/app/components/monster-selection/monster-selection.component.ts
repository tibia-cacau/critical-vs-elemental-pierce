import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  KilledMonster,
  Monster,
  SessionData,
} from '../../models/damage-calculator.model';

import { DamageCalculatorApiService } from '../../services/damage-calculator-api.service';

@Component({
  selector: 'app-monster-selection',
  templateUrl: './monster-selection.component.html',
  styleUrls: ['./monster-selection.component.scss'],
})
export class MonsterSelectionComponent {
  @Input() useSessionMode: boolean = true;
  @Input() selectedMonsters: Monster[] = [];
  @Output() selectedMonstersChange = new EventEmitter<Monster[]>();
  @Output() sessionDataChange = new EventEmitter<SessionData | null>();
  @Output() useSessionModeChange = new EventEmitter<boolean>();

  sessionText: string = '';
  sessionData: SessionData | null = null;
  isParsingSession: boolean = false;

  // Manual selection
  showMonsterSelector: boolean = false;
  monsterSearch: string = '';
  filteredMonsters: Monster[] = [];
  availableMonsters: Monster[] = [];
  searchTouched: boolean = false;

  constructor(private apiService: DamageCalculatorApiService) {}

  toggleSessionMode(): void {
    this.useSessionMode = !this.useSessionMode;
    this.useSessionModeChange.emit(this.useSessionMode);
  }

  onSessionTextChange(): void {
    this.sessionData = null;
    this.sessionDataChange.emit(null);
    this.selectedMonsters = [];
    this.selectedMonstersChange.emit([]);
  }

  onPaste(): void {
    // Aguarda o ngModel atualizar e então faz o parse automaticamente
    setTimeout(() => {
      if (this.sessionText.trim()) {
        this.parseSession();
      }
    }, 100);
  }

  parseSession(): void {
    if (!this.sessionText.trim()) return;

    this.isParsingSession = true;
    const extractedData = this.extractSessionData(this.sessionText);

    const monsterNames = extractedData.killedMonsters.map((km) => km.name);

    this.apiService.getMonstersByNames(monsterNames).subscribe({
      next: (monsters) => {
        const monstersMap = new Map(
          monsters.map((m) => [m.name.toLowerCase(), m]),
        );

        extractedData.killedMonsters.forEach((km) => {
          const monster = monstersMap.get(km.name.toLowerCase());
          if (monster) {
            km.monster = monster;
          }
        });

        this.sessionData = extractedData;
        this.sessionDataChange.emit(this.sessionData);

        this.selectedMonsters = extractedData.killedMonsters
          .filter((km) => km.monster)
          .map((km) => km.monster!);
        this.selectedMonstersChange.emit(this.selectedMonsters);

        this.isParsingSession = false;
      },
      error: (err) => {
        console.error('Error fetching monsters:', err);
        this.isParsingSession = false;
      },
    });
  }

  extractSessionData(text: string): SessionData {
    const data: SessionData = {
      killedMonsters: [],
    };

    // Trunca antes de "Looted Items:"
    const lootedItemsIndex = text.indexOf('Looted Items:');
    if (lootedItemsIndex !== -1) {
      text = text.substring(0, lootedItemsIndex);
    }

    // Agora divide as linhas após truncar
    const lines = text.split('\n').filter((line) => line.trim());

    const sessionDateRegex = /Session data: From (.+), to (.+)/i;
    const sessionDurationRegex = /Session: (.+)/i;

    for (const line of lines) {
      const sessionDateMatch = line.match(sessionDateRegex);
      if (sessionDateMatch) {
        data.sessionStart = sessionDateMatch[1];
        data.sessionEnd = sessionDateMatch[2];
        continue;
      }

      const sessionDurationMatch = line.match(sessionDurationRegex);
      if (sessionDurationMatch) {
        data.duration = sessionDurationMatch[1];
        continue;
      }

      const monsterMatch = line.match(/^\s*(\d+)x?\s+(.+)$/i);
      if (monsterMatch) {
        const quantity = parseInt(monsterMatch[1], 10);
        const name = monsterMatch[2].trim();
        data.killedMonsters.push({ quantity, name });
      }
    }

    return data;
  }

  getTotalKills(): number {
    if (!this.sessionData) return 0;
    return this.sessionData.killedMonsters.reduce(
      (sum, km) => sum + km.quantity,
      0,
    );
  }

  trackByKilledMonster(index: number, km: KilledMonster): string {
    return km.name;
  }

  // Manual selection methods
  toggleMonsterSelector(): void {
    this.showMonsterSelector = !this.showMonsterSelector;
    if (this.showMonsterSelector && this.availableMonsters.length === 0) {
      this.loadMonsters();
    }
  }

  loadMonsters(): void {
    this.apiService.getAllMonsters().subscribe({
      next: (monsters) => {
        this.availableMonsters = monsters;
      },
      error: (err) => {
        console.error('Error loading monsters:', err);
      },
    });
  }

  filterMonsters(): void {
    this.searchTouched = true;
    const query = this.monsterSearch.trim().toLowerCase();

    if (query.length < 3) {
      this.filteredMonsters = [];
      return;
    }

    this.filteredMonsters = this.availableMonsters.filter((monster) =>
      monster.name.toLowerCase().includes(query),
    );
  }

  toggleMonster(monster: Monster): void {
    const index = this.selectedMonsters.findIndex((m) => m.id === monster.id);
    if (index > -1) {
      this.selectedMonsters.splice(index, 1);
    } else {
      this.selectedMonsters.push(monster);
    }
    this.selectedMonstersChange.emit(this.selectedMonsters);
  }

  isSelected(monster: Monster): boolean {
    return this.selectedMonsters.some((m) => m.id === monster.id);
  }

  removeMonster(monster: Monster): void {
    const index = this.selectedMonsters.findIndex((m) => m.id === monster.id);
    if (index > -1) {
      this.selectedMonsters.splice(index, 1);
      this.selectedMonstersChange.emit(this.selectedMonsters);
    }
  }

  trackByMonsterId(index: number, monster: Monster): number {
    return monster.id;
  }
}
