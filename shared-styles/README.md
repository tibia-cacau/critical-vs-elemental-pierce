# Tibia Theme - Sistema de Estilos Globais

Sistema de estilos padronizado para todos os projetos do workspace, baseado no visual do Tibia com cores e componentes consistentes.

## 📁 Estrutura de Arquivos

```
shared-styles/
├── tibia-theme.scss       # Arquivo principal (importar este)
├── _variables.scss        # Variáveis de cores, espaçamentos e breakpoints
├── _inputs.scss           # Estilos de inputs, selects, textareas
├── _checkboxes.scss       # Estilos de checkboxes e radio buttons
├── _buttons.scss          # Botões (primary, secondary, danger, icon, chip)
├── _cards.scss            # Cards e containers
└── _utilities.scss        # Classes utilitárias e helpers
```

## 🎨 Paleta de Cores

### Cores Principais
- **Dourado Tibia**: `#d9a441` - Destaque principal, bordas, hover states
- **Dourado Claro**: `#e8d7b1` - Backgrounds claros, textos em fundos escuros
- **Marrom Escuro**: `#4b2e05` - Textos principais
- **Verde Tibia**: `#3e5c3a` - Sucesso, chips de resultado
- **Vermelho Tibia**: `#c41e3a` - Erros, ações destrutivas
- **Cinza**: `#5e5e5e` - Textos secundários

### Backgrounds
- **Dark**: `rgba(0, 0, 0, 0.4)` com `backdrop-filter: blur(10px)`
- **Light**: `rgba(232, 215, 177, 0.95)`

## 🚀 Como Usar

### 1. Importar no seu projeto

No arquivo `styles.scss` do seu projeto:

```scss
@import '../../shared-styles/tibia-theme.scss';
```

### 2. Usar variáveis SCSS

```scss
@import '../../shared-styles/variables';

.my-component {
  color: $tibia-gold;
  padding: $spacing-lg;
  border: $border-gold;
  border-radius: $border-radius;
}
```

### 3. Usar classes utilitárias

```html
<div class="tibia-container">
  <div class="tibia-card">
    <h2>Título</h2>
    <p>Conteúdo</p>
  </div>
</div>
```

## 🧩 Componentes

### Inputs

```html
<!-- Input padrão -->
<input type="text" placeholder="Digite algo" />

<!-- Input com erro -->
<input type="text" class="error" />

<!-- Input number -->
<input type="number" min="0" step="1" />

<!-- Select -->
<select>
  <option>Opção 1</option>
  <option>Opção 2</option>
</select>

<!-- Range slider -->
<input type="range" min="0" max="100" step="1" />
```

### Checkboxes

```html
<!-- Checkbox padrão -->
<label class="checkbox-label">
  <input type="checkbox" />
  <span>Aceito os termos</span>
</label>

<!-- Checkbox desabilitado -->
<label class="checkbox-label disabled">
  <input type="checkbox" disabled />
  <span>Opção desabilitada</span>
</label>
```

### Botões

```html
<!-- Botão primário -->
<button class="btn-primary">Salvar</button>

<!-- Botão secundário -->
<button class="btn-secondary">Cancelar</button>

<!-- Botão danger -->
<button class="btn-danger">Excluir</button>

<!-- Botão icon -->
<button class="btn-icon">
  <mat-icon>settings</mat-icon>
</button>

<!-- Chip toggle -->
<label class="chip active">
  <input type="radio" name="option" />
  <span>⚔️ Knight</span>
</label>
```

### Cards

```html
<!-- Container principal -->
<div class="tibia-container">
  
  <!-- Card padrão -->
  <div class="tibia-card">
    <h2>Título do Card</h2>
    <p>Conteúdo do card</p>
  </div>

  <!-- Info card (destaque) -->
  <div class="info-card">
    <p><strong>Atenção:</strong> Informação importante</p>
  </div>

  <!-- Dark card -->
  <div class="dark-card centered">
    <p>Resultado: 1,234,567 gp</p>
  </div>

  <!-- Chip de resultado -->
  <div class="chip-result">
    <img src="coin.svg" class="coin-icon" />
    <span>50,000 gp</span>
  </div>
</div>
```

### Layouts

```html
<!-- Grid 2 colunas -->
<div class="grid-2">
  <div>Coluna 1</div>
  <div>Coluna 2</div>
</div>

<!-- Grid 3 colunas -->
<div class="grid-3">
  <div>Col 1</div>
  <div>Col 2</div>
  <div>Col 3</div>
</div>

<!-- Flexbox utilities -->
<div class="flex flex-between flex-gap-lg">
  <span>Esquerda</span>
  <span>Direita</span>
</div>
```

### Utilitários

```html
<!-- Ícone de informação -->
<mat-icon class="info-icon" matTooltip="Ajuda">info</mat-icon>

<!-- Texto com ícone -->
<span class="icon-text">
  <img src="coin.svg" class="coin-icon" />
  <span>1,234 gp</span>
</span>

<!-- Divider -->
<hr class="divider" />

<!-- Loading spinner -->
<div class="spinner"></div>

<!-- Mensagem de erro -->
<small class="error-message">Campo obrigatório</small>
```

## 📐 Espaçamentos

Use as variáveis ou classes utilitárias:

```scss
$spacing-xs: 4px;
$spacing-sm: 6px;
$spacing-md: 8px;
$spacing-lg: 12px;
$spacing-xl: 16px;
$spacing-xxl: 20px;
```

Classes: `.mb-sm`, `.mb-md`, `.mb-lg`, `.mt-sm`, `.mt-md`, `.mt-lg`

## 🎯 Tipografia

```scss
$font-size-xs: 12px;   // Labels, small text
$font-size-sm: 13px;   // Chips, secondary
$font-size-md: 14px;   // Inputs, body
$font-size-lg: 15px;   // h3
$font-size-xl: 18px;   // Result text
$font-size-xxl: 22px;  // h2
```

Classes: `.text-center`, `.text-gold`, `.text-green`, `.text-red`, `.text-bold`, `.text-shadow`

## 📱 Responsividade

Os grids já incluem breakpoints:

- **Desktop**: 3 colunas (grid-3) ou 2 colunas (grid-2)
- **Tablet** (< 1024px): 2 colunas (grid-3) ou 2 colunas (grid-2)
- **Mobile** (< 768px): 1 coluna em ambos

## ✅ Boas Práticas

1. **Sempre importar `tibia-theme.scss`** no `styles.scss` de cada projeto
2. **Use variáveis** em vez de valores hardcoded
3. **Reutilize classes utilitárias** quando possível
4. **Mantenha a consistência** de espaçamentos e cores
5. **Teste em mobile** - os grids são responsivos

## 🔧 Customização

Para customizar um componente específico, importe apenas as variáveis:

```scss
@import '../../shared-styles/variables';

.my-custom-component {
  // Use as variáveis
  background: $tibia-gold;
  padding: $spacing-lg;
  
  // Adicione seus estilos específicos
  border-radius: 16px; // Custom
}
```

## 🎨 Material Icons

Para usar ícones de informação padronizados:

```html
<mat-icon 
  class="info-icon" 
  matTooltip="Texto de ajuda"
  matTooltipPosition="right"
>
  info
</mat-icon>
```

Certifique-se de ter o `MatIconModule` e `MatTooltipModule` importados.

## 📦 Projetos Configurados

Todos os projetos já importam o tema global:

- ✅ **loot-split**: `projects/loot-split/src/styles.scss`
- ✅ **calculators**: `projects/calculators/src/styles.scss`
- ✅ **landing**: `projects/landing/src/styles.scss`
- ✅ **shell**: `projects/shell/src/styles.scss` (quando aplicável)
- ✅ **weekly-tasks**: `projects/weekly-tasks/src/styles.scss` (quando aplicável)

## 🚨 Troubleshooting

**Erro: "File to import not found"**
- Verifique se o caminho está correto: `@import '../../shared-styles/tibia-theme.scss';`
- O caminho deve ser relativo ao arquivo `styles.scss` do projeto

**Estilos não aplicam**
- Certifique-se de que o arquivo `styles.scss` está configurado no `angular.json`
- Verifique se não há estilos conflitantes com maior especificidade

**Variáveis não funcionam**
- Importe `@import '../../shared-styles/variables';` no topo do arquivo SCSS
- Variáveis só funcionam em arquivos `.scss`, não em `.css`

## 📚 Referência Completa

Veja os arquivos originais em `shared-styles/` para:
- Lista completa de variáveis (`_variables.scss`)
- Todos os estilos de inputs (`_inputs.scss`)
- Todos os estilos de botões (`_buttons.scss`)
- Classes utilitárias completas (`_utilities.scss`)
