---
description: 'Guia de boas práticas de TypeScript'
applyTo: '/*.ts'
---

# TypeScript Instructions

## Diretrizes Gerais

- Utilize TypeScript para todo novo código.
- Prefira `interfaces` para definir estruturas de dados e tipos.
- Trabalhe com dados imutáveis sempre que possível (`const`, `readonly`).
- Use os operadores `?.` (optional chaining) e `??` (nullish coalescing).
- Evite o uso de `any`; prefira `unknown` com validação adequada.
- Em classes, sempre declare os modificadores de acesso (`public`, `private`, `protected`) para atributos e métodos.
- Sempre que possível use o pattern [early return](https://gomakethings.com/the-early-return-pattern-in-javascript/) para evitar aninhamento de ifs.

## Boas Práticas com TypeScript

- Ative e mantenha o `strict type checking`.
- Prefira inferência de tipos quando o tipo for evidente.
- Use `void` como retorno de callbacks cujo valor será ignorado.
- Evite parâmetros opcionais em callbacks, a menos que necessário.
- Use `object` em vez de `Object` e `string` em vez de `String` (evite tipos boxed).
- Evite overloads que diferem apenas pela quantidade de parâmetros em callbacks.
- Use `readonly` para propriedades que não devem ser modificadas após a criação.
- Utilize `enums` para representar conjuntos de constantes nomeadas.
- Prefira `type` ou `interface` para descrever a forma de objetos e funções.
- Estenda interfaces para evitar duplicação e melhorar a legibilidade.

## Referências

- [TypeScript Declaration Files - Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [AWS TypeScript Best Practices](https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-cdk-typescript-iac/typescript-best-practices.html)
