# Calculadora de tinta de um cômodo

Aplicação web só de front-end (React 18 + Vite 5 + TypeScript estrito), sem back-end e sem banco:
o catálogo das linhas de tinta fica fixo no código e o estado vive só na memória da página.

O protótipo da tela está em `.factor/iniciativas/sd-tc04-uc-01/prototipo/` (duas imagens).

Teste do Pack Software Delivery Express (16/12/2026). Os nomes de produto, os rendimentos e os preços são ilustrativos.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm ci` | instala as dependências |
| `npm run dev` | sobe a aplicação em http://localhost:5173 |
| `npm run build` | confere os tipos e gera `dist/` |
| `npm test` | testes de unidade (Vitest + Testing Library, jsdom) |
| `npx playwright install chromium` | baixa o Chromium dos testes de aceite |
| `npm run test:e2e` | testes de aceite (Playwright, só Chromium, 1440 × 900; sobe o `npm run dev` sozinho) |
| `npm run test:all` | **comando único**: unidade e aceite, nessa ordem |

Onde o Chromium do Playwright não roda (por exemplo, Alpine/musl), use o do sistema:
`CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:all`.

## Estrutura

- `src/dominio/`: `catalogo.ts`, `medidas.ts`, `calculo.ts`, `formatacao.ts` (funções puras, aritmética inteira)
- `src/estado/`: `useEstadoCalculadora` (estado em memória, abertura e Limpar)
- `src/componentes/`: cabeçalho, campos, escolhas, painel Resultado, aviso e Limpar
- `e2e/`: testes de aceite, um por critério
