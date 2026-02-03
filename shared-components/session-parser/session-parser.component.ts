import { Component, EventEmitter, Input, Output } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface SessionData {
  sessionStart?: string;
  sessionEnd?: string;
  duration?: string;
  killedMonsters: KilledMonster[];
  lootedItems: LootedItem[];
}

export interface KilledMonster {
  quantity: number;
  name: string;
}

export interface LootedItem {
  quantity: number;
  name: string;
}

@Component({
  selector: 'app-session-parser',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './session-parser.component.html',
  styleUrls: ['./session-parser.component.scss'],
})
export class SessionParserComponent {
  @Input() placeholder: string =
    `Session data: From 2026-01-17, 11:04:37 to 2026-01-17, 12:25:45
Session: 01:21h
Killed Monsters:
  463x burning book
  130x guardian of tales
  37x ink blob
  455x rage squid`;

  @Input() showSessionSummary: boolean = true;

  @Output() sessionParsed = new EventEmitter<SessionData>();
  @Output() sessionCleared = new EventEmitter<void>();

  sessionText: string = '';
  sessionData: SessionData | null = null;
  isParsingSession: boolean = false;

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

    this.sessionData = extractedData;
    this.sessionParsed.emit(this.sessionData);
    this.isParsingSession = false;
  }

  extractSessionData(text: string): SessionData {
    const data: SessionData = {
      killedMonsters: [],
      lootedItems: [],
    };

    // Encontrar as seções
    const lootedItemsIndex = text.indexOf('Looted Items:');
    const killedMonstersIndex = text.indexOf('Killed Monsters:');

    // Extrair texto de monstros (entre Killed Monsters e Looted Items)
    let monstersText = text;
    if (lootedItemsIndex !== -1 && killedMonstersIndex !== -1) {
      monstersText = text.substring(killedMonstersIndex, lootedItemsIndex);
    } else if (killedMonstersIndex !== -1) {
      monstersText = text.substring(killedMonstersIndex);
    }

    // Extrair texto de itens (após Looted Items)
    let itemsText = '';
    if (lootedItemsIndex !== -1) {
      itemsText = text.substring(lootedItemsIndex);
    }

    const allLines = text.split('\n').filter((line) => line.trim());
    const monstersLines = monstersText
      .split('\n')
      .filter((line) => line.trim());
    const itemsLines = itemsText.split('\n').filter((line) => line.trim());

    const sessionDateRegex = /Session data: From (.+), to (.+)/i;
    const sessionDurationRegex = /Session: (.+)/i;
    const itemRegex = /^\s*(\d+)x?\s+(.+)$/i;

    // Parse session info
    for (const line of allLines) {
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
    }

    // Parse killed monsters
    for (const line of monstersLines) {
      const monsterMatch = line.match(itemRegex);
      if (monsterMatch && !line.includes('Killed Monsters:')) {
        const quantity = parseInt(monsterMatch[1], 10);
        const name = monsterMatch[2].trim();
        data.killedMonsters.push({ quantity, name });
      }
    }

    // Parse looted items
    for (const line of itemsLines) {
      const itemMatch = line.match(itemRegex);
      if (itemMatch && !line.includes('Looted Items:')) {
        const quantity = parseInt(itemMatch[1], 10);
        const name = itemMatch[2].trim();
        data.lootedItems.push({ quantity, name });
      }
    }

    return data;
  }

  clearSession(): void {
    this.sessionText = '';
    this.sessionData = null;
    this.sessionCleared.emit();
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

  trackByLootedItem(index: number, item: LootedItem): string {
    return item.name;
  }
}
