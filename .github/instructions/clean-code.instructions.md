---
description: 'Guia de boas práticas de Clean Code para JavaScript e TypeScript'
applyTo: '**/*.{ts,js}
---

# Clean Code: Guia de Boas Práticas

## Nomenclatura de Variáveis

- Evite nomes genéricos como `data`, `list`, `response`.
- Não use diminutivos como `u`, `d`, `resp`.
- Prefira nomes descritivos e semânticos:
  `availableWeekdays` ao invés de `days`,
  `usersStartingWithLetterD` ao invés de `filtered`.

O tamanho da variável não é problema se a semântica estiver clara.

## Variáveis Booleanas

- Sempre nomeie booleans como perguntas:
  - `isLoading`, `hasPermission`, `canSubmit`.
- Evite nomes ambíguos ou genéricos: `disabled`, `loading`.

Se a leitura `if isLoading` fizer sentido gramaticalmente, o nome está bom.

## Causa vs Efeito

- Evite nomear variáveis pelo efeito (`isButtonDisabled`).
- Prefira nomear pela causa (`isFormSubmitting`).

## Código em Inglês

- Nomeie **tudo** (variáveis, funções, tabelas, arquivos) em inglês.
- Não misture português e inglês.

## Condicionais

### Negação

- Evite negações complexas: `if (!isAdult || !isFromBrazil)`
- Prefira expressões afirmativas: `if (isMinor && isOutsideBrazil)`

### Early Return

- Sempre que possível, use `return` cedo para evitar `else`.

```js
if (!user) {
	return 'Usuário inválido';
}

// lógica continua aqui
```

### Evite Condicionais Aninhadas

- `if` dentro de `if` dentro de `if`
- Escreva condicionais lineares ou extraia para funções auxiliares.

## Parâmetros e Desestruturação

- Prefira **objetos nomeados** como parâmetros:

```ts
function createUser({ name, email, password }) {}
```

- Evite múltiplos argumentos soltos:

```ts
function createUser(name, email, password) {} // ruim
```

- Também retorne objetos:

```ts
return { user, token };
```

## Números Mágicos

- Evite números soltos sem contexto: `2592000000`
- Use constantes nomeadas:

```ts
const THIRTY_DAYS_IN_MS = 1000 * 60 * 60 * 24 * 30;
setTimeout(doSomething, THIRTY_DAYS_IN_MS);
```

- Nomeie o **formato dos valores**:
  `priceInCents`, `durationInMinutes`, `discountInPercent`

## Comentários vs Documentação

- Use comentários para explicar o **"porquê"**, não o "o quê":

```ts
// Workaround: bug na lib X ao carregar datas vazias
const date = format(fallbackDate);
```

- Não use comentário como documentação de funcionamento do código.

Código deve ser autoexplicativo. Documentação complexa deve estar em local separado.

## Evite Syntactic Sugars Ambíguos

- Evite `!!value`, `+value`, `value + ''`
- Prefira construtores explícitos:

```ts
Boolean(value);
Number(value);
String(value);
```

Clareza vence concisão. Seja explícito, mesmo que gaste 2 linhas a mais.

## Dica Final

Sempre revise:

- A variável diz claramente o que representa?
- A função comunica bem o que faz?
- Alguém que nunca viu esse código consegue entender?
