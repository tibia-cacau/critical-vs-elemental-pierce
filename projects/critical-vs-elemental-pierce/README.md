# ⚔️ Critical vs Elemental Pierce Calculator

Aplicação Angular para comparar builds **Critical** vs **Elemental Pierce** contra monstros do Tibia.

## 🎯 Funcionalidades

- ✅ Formulário completo de configuração de builds
- ✅ Composição elemental multi-elemento (Physical, Fire, Ice, Energy, Earth, Holy, Death)
- ✅ Critical Build com sistema de tiers (Transcendence Legs + Amplification Boots)
- ✅ Pierce Build com elemental pierce e armor penetration
- ✅ Seleção de múltiplos monstros do banco de dados
- ✅ Comparação visual com tabelas e estatísticas
- ✅ Recomendação automática do melhor build
- ✅ Integração com API backend Java Spring Boot

## 🚀 Como Rodar

### Pré-requisitos

1. Backend rodando em `http://localhost:8080`
2. Node.js e npm instalados
3. Angular CLI instalado

### Iniciar Aplicação

```bash
# Na raiz do projeto tibia-cacau
npm run start:crit-vs-pierce
```

A aplicação estará disponível em: `http://localhost:4202`

## 📊 Estrutura do Projeto

```
src/
├── app/
│   ├── models/
│   │   └── damage-calculator.model.ts    # Interfaces TypeScript
│   ├── services/
│   │   └── damage-calculator-api.service.ts  # Integração com backend
│   ├── components/
│   │   ├── calculator-form/              # Formulário de configuração
│   │   ├── monster-selector/             # Seleção de monstros
│   │   └── comparison-results/           # Exibição de resultados
│   ├── app.component.*                   # Componente principal
│   ├── app.module.ts                     # Módulo raiz
│   └── app-routing.module.ts             # Rotas
├── assets/
├── index.html
├── main.ts
└── styles.scss
```

## 🎮 Como Usar

### 1. Configure o Dano Base e Composição Elemental

- **Dano Base**: Dano por hit da sua arma/spell
- **Composição Elemental**: Distribua 100% entre os elementos
  - Exemplo: 70% Physical + 30% Fire

### 2. Configure Critical Build

- **Base Crit Chance**: Sua chance de crítico base (ex: 12%)
- **Critical Damage**: Dano adicional do crítico (ex: 72%)
- **Transcendence Legs Tier**: 1-10 (aumenta proc rate de avatar)
- **Amplification Boots Tier**: 1-10 (amplifica o tier das legs)
- **Hits Per Hour**: Quantidade de hits para simulação (ex: 3600)

### 3. Configure Pierce Build

- **Elemental Pierce**: Percentual de pierce por elemento
  - Fire Pierce, Ice Pierce, Energy Pierce, etc.
- **Armor Penetration**: Redução de armor do monstro (apenas físico)

### 4. Selecione Monstros

- Use a busca para filtrar monstros
- Clique nos cards para selecionar múltiplos monstros
- Visualize HP, Armor e Resistências de cada um

### 5. Calcule e Compare

- Clique em "🔍 Calcular Comparação"
- Visualize os resultados:
  - **Average Increase %**: Aumento médio de dano
  - **Effective DPS**: DPS efetivo considerando monstros
  - **Adjusted Crit Chance**: Chance crítica ajustada com legs/boots
  - **Comparison Table**: Comparação detalhada por monstro

## 📐 Fórmulas Implementadas

### Critical Build

```typescript
// Adjusted Crit Chance
legsProcRate = TranscendenceTier[tier] × (1 + AmplificationTier[bootsTier]);
avatarsPerHour = (hitsPerHour / 2) × legsProcRate;
avatarCritHits = avatarsPerHour × 6; // 3 turns × 2 hits
normalCritHits = (hitsPerHour - avatarCritHits) × baseCritChance;
adjustedCritChance = (avatarCritHits + normalCritHits) / hitsPerHour;

// Average Damage Increase
averageIncrease = adjustedCritChance × criticalDamage;
```

### Pierce Build

```typescript
// Pierced Resistance
if (originalResistance < 100) {
  piercedResistance = original - pierce;
} else {
  piercedResistance = original - pierce / 2;
}
piercedResistance = max(0, piercedResistance);

// Physical Damage
physicalDamage = damage - armor × (1 - armorPenetration / 100);

// Elemental Damage
elementalDamage = damage × (piercedResistance / 100);
```

## 🔗 Integração com Backend

A aplicação consome os seguintes endpoints:

- `GET /api/calculator/monsters` - Lista todos os monstros
- `GET /api/calculator/monsters/search?name={name}` - Busca monstros por nome
- `GET /api/calculator/monsters/{id}` - Detalhes de um monstro
- `POST /api/calculator/compare` - Compara builds contra monstros

### Exemplo de Request

```json
{
  "baseDamage": 1000,
  "elementalComposition": {
    "physical": 70,
    "fire": 30
  },
  "criticalBuild": {
    "baseCritChance": 12.0,
    "criticalDamage": 72.0,
    "legsTier": 10,
    "bootsTier": 10,
    "hitsPerHour": 3600
  },
  "pierceBuild": {
    "elementalPierce": {
      "fire": 20
    },
    "armorPenetration": 25
  },
  "monsterIds": [1, 2, 3]
}
```

## 🎨 Design

- **Dark Theme**: Tema escuro inspirado em Tibia
- **Gradient Headers**: Headers com gradientes vibrantes
- **Responsive**: Layout responsivo para desktop e mobile
- **Color-coded**: Elementos destacados por cor (Critical = vermelho, Pierce = ciano)

## 🐛 Troubleshooting

### Backend não responde

- Verifique se o backend está rodando em `http://localhost:8080`
- Confirme que o sync de monstros foi concluído
- Verifique logs do console do navegador

### Composição elemental inválida

- A soma dos percentuais deve ser exatamente 100%
- Use múltiplos de 5 para facilitar

### Nenhum monstro aparece

- Aguarde o backend finalizar o sync inicial (~7 minutos)
- Verifique conectividade com a API

## 📚 Tecnologias

- **Angular 16**: Framework frontend
- **TypeScript**: Linguagem tipada
- **SCSS**: Pré-processador CSS
- **RxJS**: Programação reativa
- **HttpClient**: Comunicação com API REST

## 🚧 TODO / Melhorias Futuras

- [ ] Adicionar gráficos com ng2-charts
- [ ] Persistir configurações no localStorage
- [ ] Adicionar presets de builds populares
- [ ] Export de resultados em CSV/PDF
- [ ] Dark/Light theme toggle
- [ ] Animações nas transições
- [ ] PWA support

---

**Versão**: 1.0  
**Data**: Janeiro 2026  
**Status**: ✅ Projeto Completo
