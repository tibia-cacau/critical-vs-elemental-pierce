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
  elementalComposition?: { [key: string]: number };
  baseCritChance: number;
  criticalDamage: number;
  legsTier: number;
  bootsTier: number;
  hitsPerHour: number;
}

export interface PierceBuildRequest {
  elementalComposition?: { [key: string]: number };
  elementalPierce: { [key: string]: number };
  armorPenetration: number;
  criticalChance?: number; // Chance de critical na build híbrida
  criticalDamage?: number; // Dano critical na build híbrida
  legsTier?: number; // Tier da legs (afeta crit chance)
  bootsTier?: number; // Tier da bota (amplifica legs)
  hitsPerHour?: number; // Hits por hora para cálculo de avatars
}

export interface DamageComparisonRequest {
  baseDamage: number;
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
  quantity?: number; // Quantidade de kills deste monstro
  weightedContribution?: number; // % de contribuição no resultado final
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
