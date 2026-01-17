export interface Monster {
  id: number;
  tibiadraptorId: number;
  name: string;
  hitpoints: number;
  armor: number;
  mitigation: number;
  areas: string;
  resistances: MonsterResistance[];
  lastSyncedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface MonsterResistance {
  elementType: string;
  resistanceValue: number;
}

export interface CriticalBuildRequest {
  baseCritChance: number;
  criticalDamage: number;
  legsTier: number;
  bootsTier: number;
  hitsPerHour: number;
}

export interface PierceBuildRequest {
  elementalPierce: { [key: string]: number };
  armorPenetration: number;
}

export interface DamageComparisonRequest {
  baseDamage: number;
  elementalComposition: { [key: string]: number };
  criticalBuild: CriticalBuildRequest;
  pierceBuild: PierceBuildRequest;
  monsterIds: number[];
  monsterQuantities?: { [monsterId: number]: number }; // Quantidades de cada monstro
}

export interface BuildResultDto {
  averageIncreasePercentage: number;
  effectiveDps: number;
  adjustedCritChance?: number;
}

export interface MonsterComparisonDto {
  monsterId: number;
  monsterName: string;
  criticalBuildDamage: number;
  pierceBuildDamage: number;
  betterBuild: 'CRITICAL' | 'PIERCE' | 'EQUAL';
  damagePercentageDifference: number;
}

export interface DamageComparisonResponse {
  criticalBuildResult: BuildResultDto;
  pierceBuildResult: BuildResultDto;
  recommendation: string;
  monsterComparisons: MonsterComparisonDto[];
}

export interface KilledMonster {
  name: string;
  quantity: number;
  monster?: Monster;
}

export interface SessionData {
  sessionStart?: string;
  sessionEnd?: string;
  duration?: string;
  killedMonsters: KilledMonster[];
}
