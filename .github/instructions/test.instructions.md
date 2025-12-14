---
description: 'Instruções para criar testes unitários com Jest'
applyTo: '**/*.spec.{js,ts}'
---

# Testes unitários

Criar testes unitários utilizando Jest para o código fornecido.

## Estrutura dos Testes

- Use nomes de teste descritivos que expliquem o comportamento esperado
- Use blocos `describe` aninhados para organizar testes relacionados

## Linguagem da Resposta

- Gere o código do teste unitário em inglês.
- Para descrever os ITs dos testes, siga o padrão gramatical correto e o estilo do código existente.

## Diretrizes de Implementação

- Sempre defina explicitamente o valor da variável ou o tipo parcial .
- Não faça uso de `as unknown as` ou `as any`
- Os testes devem cobrir:
  - 100% das linhas do código.
  - 100% dos branches (caminhos de execução).
  - Todos os tratamentos de erro implementados no código.
- Adapte-se ao padrão de formatação do projeto.
- Siga o padrão Triple A (Arrange, Act, Assert) para estruturar os testes, não é necessário adicionar comentários entre de cada etapa, apenas deixe uma linha em branco.
- Quando for necessário fazer teste com metodos ou atributos privados ou protegidos use a sintaxe `component["method"]` ao invés de `(component as any).method`
- Quando precisar sobrescrever alguma propriedade `readonly` para algum `mock` ou `spy`, use a sintaxe `Object.defineProperty(component, "prop", { value: valor, writable: true })` ou `jest.replaceProperty(component, "prop", "valor");`
- Nunca use `@ts-expect-error`, sempre faça a tipagem correta, ou use o método `fromPartial` do pacote do pacote `@total-typescript/shoehorn`
- Nunca use `@ts-ignore`
- Nunca use o schema `NO_ERRORS_SCHEMA`

## Ferramentas e Pacotes

- Use o método `fromPartial` do pacote [`@total-typescript/shoehorn`](https://www.npmjs.com/package/@total-typescript/shoehorn) para criar mocks parciais, quando necessário.
  - Use o método `fromPartial` no local mais proximo de uso, não na declaração do mock.

## Mocks

- Faça mock de dependências externas (APIs, serviços, etc.) para isolar os testes
- Use `jest.mock()` para mocks de nível de módulo
- Use `jest.spyOn()` para mocks de funções específicas
- Use `mockImplementation()` ou `mockReturnValue()` para definir o comportamento do mock
- Restaure os mocks entre os testes com `jest.resetAllMocks()` no `afterEach`
- Sempre que houver uso do Router do Angular, crie o mock das rodas usadas.
  - Exemplo: `{ provide: Router, useValue: { url: "/path/:param", navigateByUrl: jest.fn() } },`
- Use o provider `provideMockStore({ initialState: {} })` sempre que ouver a Store do NgRX em uso no componente. O provider deve ser importado de: `import { provideMockStore } from '@ngrx/store/testing';`
- Use `store.overrideSelector(selectNameGoesHere, true);` quando for necesário sobrescrever o retorno de um diferente da store para um teste. Define e injete a store usando: `let store: MockStore; store = TestBed.inject(MockStore);` que deve ser importado de `import { MockStore } from '@ngrx/store/testing';`

Quando for gerar dados de mock, use os dados abaixo.

### Nomes de pessoas

John, Jane, Richard, Baby, Janie, Johnny, Alice, Bob

### Sobrenomes de pessoas

Doe, Roe, Smith, Johnson

### CPF

Quando precisar CPF, use um dos valores abaixo preenchendo com 6 zeros a esquerda.

`10405`, `55417`, `56146`, `56308`, `57622`, `59323`, `60763`, `61069`, `61301`, `61905`

### CNPJ

- 01.858.774/0001-10
- 59.588.111/0001-03

### Endereços

Use os dados do JSON abaixo para mocks de endereço.

```json
[
	{
		"cep": "04794-000",
		"logradouro": "Avenida das Nações Unidas",
		"bairro": "Vila Gertrudes",
		"cidade": "São Paulo",
		"uf": "SP",
		"estado": "São Paulo"
	},
	{
		"cep": "90470-340",
		"logradouro": "Avenida Soledade",
		"bairro": "Petrópolis",
		"cidade": "Porto Alegre",
		"uf": "RS",
		"estado": "Rio Grande do Sul"
	}
]
```

## Instrução Final

- Não repita os testes existentes.
