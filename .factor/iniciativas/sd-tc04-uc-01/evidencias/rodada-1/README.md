# Evidências da verificação · Calculadora de tinta de um cômodo (versão 1.0)

Rodada 1 (primeira rodada) · pasta rodada-1

## Resumo

- **Data:** 2026-12-16
- **Iniciativa:** Calculadora de tinta de um cômodo (versão 1.0) (SD-TC04-UC-01)
- **Casos executados:** 29
- **Aprovados:** 27
- **Reprovados:** 2
- **Bloqueados:** 0
- **Defeitos:** 4 (4 em aberto)
- **Aceite do PM:** aguardando a decisão do PM

**Critério de aprovação:** Todos os casos de aceite aprovados e nenhum Defeito aberto de severidade média, alta ou crítica.

| Tipo | Total | Aprovados | Reprovados | Bloqueados |
|---|---:|---:|---:|---:|
| Critérios de aceite | 26 | 24 | 2 | 0 |
| Requisitos não funcionais | 3 | 3 | 0 | 0 |

**Versão testada**

| Repositório | Branch | Commit | PR |
|---|---|---|---|
| sd-express-calculadora-de-tinta | factor/sd-tc04-uc-01-202612161820 | `f1629c29d23df15816cd528c3d8bec7fdfdf9442` | #1 |

## Critérios de aceite

### CT1 · CA1 · Aprovado

**Requisito:** Os campos das paredes mostram 14,00 e 2,70 e a tela mostra a área a pintar de 34,92 m², com a porta e a janela descontadas.

- **Resultado:** Aprovado
- **História:** H7 · Como consumidor que vai pintar um cômodo, quero informar o comprimento total e a altura das paredes e a largura e a altura da porta e da janela, para que a conta desconte a porta e a janela. Uma porta e uma janela sempre; para não descontar, zero a medida.
- **Resultado esperado:** Os campos das paredes mostram 14,00 e 2,70 e a tela mostra a área a pintar de 34,92 m², com a porta e a janela descontadas (37,80 m² das paredes menos 2,88 m²).
- **Observado:** Com 14,00 e 2,70 digitados, os campos das paredes mostram 14,00 e 2,70 e o painel Resultado mostra Área das paredes 37,80 m², Porta e janela 2,88 m² (descontadas da área) e Área a pintar 34,92 m². Teste da Fase 4 CA1 passou.

**O que foi feito**

1. Abrir http://localhost:5173 numa janela nova do Chromium com 1440 px de largura e confirmar a abertura: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00
2. Digitar 14,00 no campo Comprimento total das paredes
3. Digitar 2,70 no campo Altura das paredes
4. Capturar o print dos campos das paredes e do painel Resultado
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA1:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se a tela mostra outro valor; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Campos das paredes com 14,00 e 2,70 e painel Resultado com 37,80 m², 2,88 m² e 34,92 m² · [prints/CT1.png](prints/CT1.png)

![Campos das paredes com 14,00 e 2,70 e painel Resultado com 37,80 m², 2,88 m² e 34,92 m²](prints/CT1.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA1) e leituras dos passos · [textos/CT1.txt](textos/CT1.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA1:):
  ✓  11 [chromium] › e2e/resultado.spec.ts:28:1 › CA1: 14,00 e 2,70 nas paredes mostram área a pintar de 34,92 m², com porta e janela descontadas (771ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:52:29Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Suvinil\nFale com a gente\nProdutos\nCores\nIdeias de pintura\nCalculadora de tinta\n\nInício / Calculadora de tinta\n\nQuanto de tinta este cômodo precisa?\n\nInforme as paredes, a porta e a janela do cômodo. A calculadora mostra a área, os litros, os galões e o custo.\n\nMedidas do cômodo\nLinha de tinta\nRende & Cobre Muito\nFosco Sempre Limpo\nToque Fosco Completo\nDemãos\n1\n2\n3\nParedes\nComprimento total das paredes\nm\nAltura das paredes\nm\nPorta\nLargura da porta\nm\nAltura da porta\nm\nJanela\nLargura da janela\nm\nAltura da janela\nm\nLIMPAR\nResultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "digitar 14,00 no comprimento total",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Suvinil\nFale com a gente\nProdutos\nCores\nIdeias de pintura\nCalculadora de tinta\n\nInício / Calculadora de tinta\n\nQuanto de tinta este cômodo precisa?\n\nInforme as paredes, a porta e a janela do cômodo. A calculadora mostra a área, os litros, os galões e o custo.\n\nMedidas do cômodo\nLinha de tinta\nRende & Cobre Muito\nFosco Sempre Limpo\nToque Fosco Completo\nDemãos\n1\n2\n3\nParedes\nComprimento total das paredes\nm\nAltura das paredes\nm\nPorta\nLargura da porta\nm\nAltura da porta\nm\nJanela\nLargura da janela\nm\nAltura da janela\nm\nLIMPAR\nResultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "digitar 2,70 na altura",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Início / Calculadora de tinta\n\nQuanto de tinta este cômodo precisa?\n\nInforme as paredes, a porta e a janela do cômodo. A calculadora mostra a área, os litros, os galões e o custo.\n\nMedidas do cômodo\nLinha de tinta\nRende & Cobre Muito\nFosco Sempre Limpo\nToque Fosco Completo\nDemãos\n1\n2\n3\nParedes\nComprimento total das paredes\nm\nAltura das paredes\nm\nPorta\nLargura da porta\nm\nAltura da porta\nm\nJanela\nLargura da janela\nm\nAltura da janela\nm\nLIMPAR\nResultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, p
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT2 · CA2 · Aprovado

**Requisito:** A área da porta e janela passa a 1,20 m² e a área a pintar passa a 36,60 m²: a porta deixa de ser descontada.

- **Resultado:** Aprovado
- **História:** H7 · Como consumidor que vai pintar um cômodo, quero informar o comprimento total e a altura das paredes e a largura e a altura da porta e da janela, para que a conta desconte a porta e a janela. Uma porta e uma janela sempre; para não descontar, zero a medida.
- **Resultado esperado:** A área da porta e janela passa a 1,20 m² e a área a pintar passa a 36,60 m²: a porta deixa de ser descontada.
- **Observado:** Antes, com 14,00 × 2,70 e porta 0,80 × 2,10: Porta e janela 2,88 m² e Área a pintar 34,92 m². Depois de trocar a largura da porta para 0: Porta e janela 1,20 m² e Área a pintar 36,60 m² (Tinta 7,320 L, 3 galões, R$ 569,70). Teste da Fase 4 CA2 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 no comprimento total e 2,70 na altura das paredes e confirmar a área a pintar de 34,92 m² e Porta e janela de 2,88 m² (print do antes)
3. Trocar a Largura da porta de 0,80 para 0 (apagar o campo e digitar 0)
4. Capturar o print do painel Resultado (o depois)
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA2:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se a porta continua descontada ou outro valor aparece; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Largura da porta 0 e painel Resultado com Porta e janela 1,20 m² e Área a pintar 36,60 m² · [prints/CT2.png](prints/CT2.png)

![Largura da porta 0 e painel Resultado com Porta e janela 1,20 m² e Área a pintar 36,60 m²](prints/CT2.png)

**Evidência (print):** Antes: porta 0,80 × 2,10, Porta e janela 2,88 m², Área a pintar 34,92 m² · [quadros/H7/CT2-q02.png](quadros/H7/CT2-q02.png)

![Antes: porta 0,80 × 2,10, Porta e janela 2,88 m², Área a pintar 34,92 m²](quadros/H7/CT2-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA2) e leituras dos passos · [textos/CT2.txt](textos/CT2.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA2:):
  ✓  12 [chromium] › e2e/resultado.spec.ts:38:1 › CA2: largura da porta 0 passa porta e janela a 1,20 m² e área a pintar a 36,60 m² (866ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:52:58Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 nas paredes (antes)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L."
  }
 },
 {
  "acao": "trocar a largura da porta para 0",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n3 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n1,20 m²\nÁrea a pintar\n36,60 m²\nTinta necessária\n10 m² por litro, por demão\n7,320 L\nCusto estimado\nR$ 569,70\n\n3 galões de R$ 189,90. Sobram 3,480 L."
  }
 }
]
```

### CT3 · CA3 · Aprovado

**Requisito:** O campo mostra 99,99: a primeira vírgula e o valor máximo da faixa são aceitos.

- **Resultado:** Aprovado
- **História:** H8 · Como consumidor, quero que os campos de medida só aceitem dígitos e uma vírgula decimal, de 0 a 99,99 com até 2 casas, para não digitar medida inválida.
- **Resultado esperado:** O campo mostra 99,99: a primeira vírgula e o valor máximo da faixa são aceitos.
- **Observado:** Com o campo Comprimento total das paredes vazio, as teclas 9, 9, vírgula, 9 e 9 deixam o campo com 99,99; nenhuma tecla recusada. Teste da Fase 4 CA3 passou.

**O que foi feito**

1. Abrir http://localhost:5173 e clicar no campo Comprimento total das paredes, vazio
2. Digitar, uma tecla de cada vez e nesta ordem: 9, 9, vírgula, 9, 9
3. Ler o valor do campo e capturar o print
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA3:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
5. Aprovado se o campo fica com 99,99; reprovado se alguma tecla for recusada ou o campo mostrar outro texto; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Campo Comprimento total das paredes com 99,99 · [prints/CT3.png](prints/CT3.png)

![Campo Comprimento total das paredes com 99,99](prints/CT3.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA3) e leituras dos passos · [textos/CT3.txt](textos/CT3.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA3:):
  ✓   2 [chromium] › e2e/medidas-e-escolhas.spec.ts:14:1 › CA3: digitar 9, 9, vírgula, 9 e 9 deixa 99,99 no campo (1.1s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:53:41Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "teclas 9 9 , 9 9 no comprimento total",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "99,99",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 }
]
```

### CT4 · CA4 · Aprovado

**Requisito:** O campo mostra 12,53: a letra, a segunda vírgula e o 4, que seria a terceira casa decimal, não entram.

- **Resultado:** Aprovado
- **História:** H8 · Como consumidor, quero que os campos de medida só aceitem dígitos e uma vírgula decimal, de 0 a 99,99 com até 2 casas, para não digitar medida inválida.
- **Resultado esperado:** O campo mostra 12,53: a letra, a segunda vírgula e o 4, que seria a terceira casa decimal, não entram.
- **Observado:** Teclas 1, 2, vírgula, 5, a, vírgula, 3, 4 no campo vazio: o valor passa por 1, 12, 12,, 12,5, fica 12,5 depois da letra a e da segunda vírgula, vai a 12,53 com o 3 e continua 12,53 depois do 4. Campo final 12,53. Teste da Fase 4 CA4 passou.

**O que foi feito**

1. Abrir http://localhost:5173 e clicar no campo Comprimento total das paredes, vazio
2. Digitar, uma tecla de cada vez e nesta ordem: 1, 2, vírgula, 5, a (a letra), vírgula (a segunda), 3, 4
3. Ler o valor do campo e capturar o print
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA4:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
5. Aprovado se o campo fica com 12,53; reprovado se a letra, a segunda vírgula ou o 4 entrarem; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Campo Comprimento total das paredes com 12,53 · [prints/CT4.png](prints/CT4.png)

![Campo Comprimento total das paredes com 12,53](prints/CT4.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA4) e o valor do campo depois de cada tecla · [textos/CT4.txt](textos/CT4.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA4:):
  ✓   1 [chromium] › e2e/medidas-e-escolhas.spec.ts:22:1 › CA4: 1, 2, vírgula, 5, a, vírgula, 3 e 4 deixa 12,53 no campo (1.1s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:53:42Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "tecla 1",
  "valor": "1"
 },
 {
  "acao": "tecla 2",
  "valor": "12"
 },
 {
  "acao": "tecla ,",
  "valor": "12,"
 },
 {
  "acao": "tecla 5",
  "valor": "12,5"
 },
 {
  "acao": "tecla a",
  "valor": "12,5"
 },
 {
  "acao": "tecla ,",
  "valor": "12,5"
 },
 {
  "acao": "tecla 3",
  "valor": "12,53"
 },
 {
  "acao": "tecla 4",
  "valor": "12,53"
 },
 {
  "acao": "fim",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "12,53",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 }
]
```

### CT5 · CA5 · Aprovado

**Requisito:** O campo mostra 10: o terceiro dígito, que levaria o valor a 100, acima de 99,99, não entra.

- **Resultado:** Aprovado
- **História:** H8 · Como consumidor, quero que os campos de medida só aceitem dígitos e uma vírgula decimal, de 0 a 99,99 com até 2 casas, para não digitar medida inválida.
- **Resultado esperado:** O campo mostra 10: o terceiro dígito, que levaria o valor a 100, acima de 99,99, não entra.
- **Observado:** Teclas 1, 0, 0 no campo Altura das paredes vazio: o valor passa por 1 e 10 e continua 10 depois do terceiro dígito; o campo mostra 10, sem 10,00. Teste da Fase 4 CA5 passou.

**O que foi feito**

1. Abrir http://localhost:5173 e clicar no campo Altura das paredes, vazio
2. Digitar, uma tecla de cada vez e nesta ordem: 1, 0, 0
3. Ler o valor do campo e capturar o print
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA5:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
5. Aprovado se o campo fica com 10 (sem 10,00); reprovado se o terceiro dígito entrar e o campo mostrar 100; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Campo Altura das paredes com 10 · [prints/CT5.png](prints/CT5.png)

![Campo Altura das paredes com 10](prints/CT5.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA5) e o valor do campo depois de cada tecla · [textos/CT5.txt](textos/CT5.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA5:):
  ✓   3 [chromium] › e2e/medidas-e-escolhas.spec.ts:31:1 › CA5: 1, 0 e 0 na altura das paredes deixa 10 no campo (626ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:53:44Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "tecla 1",
  "valor": "1"
 },
 {
  "acao": "tecla 0",
  "valor": "10"
 },
 {
  "acao": "tecla 0",
  "valor": "10"
 },
 {
  "acao": "fim",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "10",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 }
]
```

### CT6 · CA6 · Aprovado

**Requisito:** A escolha da linha oferece exatamente três opções (Rende &amp; Cobre Muito, Fosco Sempre Limpo e Toque Fosco Completo); Rende &amp; Cobre Muito fica escolhida e Fosco Sempre Limpo deixa de estar escolhida.

- **Resultado:** Aprovado
- **História:** H9 · Como consumidor, quero escolher uma entre as três linhas de tinta do catálogo fixo no código (rendimento e preço do galão de cada uma), para que a conta use o rendimento e o preço da linha escolhida.
- **Resultado esperado:** A escolha da linha oferece exatamente três opções (Rende &amp; Cobre Muito, Fosco Sempre Limpo e Toque Fosco Completo); Rende &amp; Cobre Muito fica escolhida e Fosco Sempre Limpo deixa de estar escolhida.
- **Observado:** A escolha Linha de tinta tem três opções: Rende &amp; Cobre Muito, Fosco Sempre Limpo e Toque Fosco Completo; na abertura só Fosco Sempre Limpo está marcada. Depois do clique em Rende &amp; Cobre Muito, só ela fica marcada (aria-pressed) e Fosco Sempre Limpo deixa de estar. Teste da Fase 4 CA6 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Contar as opções da escolha Linha de tinta e ler o nome de cada uma; conferir que só Fosco Sempre Limpo está marcada (print do antes)
3. Clicar em Rende &amp; Cobre Muito
4. Capturar o print da escolha da linha depois do clique
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA6:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se houver outra quantidade de opções, outro nome ou duas marcadas; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Rende &amp; Cobre Muito marcada e as outras duas linhas sem marca · [prints/CT6.png](prints/CT6.png)

![Rende &amp; Cobre Muito marcada e as outras duas linhas sem marca](prints/CT6.png)

**Evidência (print):** Antes: Fosco Sempre Limpo marcada na abertura · [quadros/H9/CT6-q01.png](quadros/H9/CT6-q01.png)

![Antes: Fosco Sempre Limpo marcada na abertura](quadros/H9/CT6-q01.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA6) e as opções e marcas lidas · [textos/CT6.txt](textos/CT6.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA6:):
  ✓   4 [chromium] › e2e/medidas-e-escolhas.spec.ts:41:1 › CA6: a linha oferece exatamente três opções e Rende & Cobre Muito fica escolhida (704ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:54:33Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "clicar em Rende & Cobre Muito",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Rende & Cobre Muito"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 }
]
```

### CT7 · CA7 · Aprovado

**Requisito:** A tela mostra 5,820 L, 2 galões, R$ 319,80 e sobra de 1,380 L, com o rendimento 12 e o preço R$ 159,90 da linha.

- **Resultado:** Aprovado
- **História:** H9 · Como consumidor, quero escolher uma entre as três linhas de tinta do catálogo fixo no código (rendimento e preço do galão de cada uma), para que a conta use o rendimento e o preço da linha escolhida.
- **Resultado esperado:** A tela mostra 5,820 L, 2 galões, R$ 319,80 e sobra de 1,380 L, com o rendimento 12 (subtexto 12 m² por litro, por demão) e o preço R$ 159,90 da linha (detalhe 2 galões de R$ 159,90. Sobram 1,380 L.).
- **Observado:** Com 14,00 × 2,70 e Fosco Sempre Limpo: 6,984 L, 2 galões, R$ 379,80. Depois do clique em Rende &amp; Cobre Muito: Tinta necessária 5,820 L com o subtexto 12 m² por litro, por demão; 2 galões de 3,6 L; Custo estimado R$ 319,80; detalhe 2 galões de R$ 159,90. Sobram 1,380 L. Teste da Fase 4 CA7 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 no comprimento total e 2,70 na altura das paredes e conferir o resultado de Fosco Sempre Limpo (6,984 L, 2 galões, R$ 379,80)
3. Clicar em Rende &amp; Cobre Muito
4. Ler a Tinta necessária (com o subtexto de rendimento), o destaque de galões, o Custo estimado e o detalhe do custo; capturar o print do painel Resultado
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA7:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se qualquer valor, o rendimento ou o preço diferirem; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado com Rende &amp; Cobre Muito: 5,820 L, 12 m² por litro, 2 galões, R$ 319,80 e sobra de 1,380 L · [prints/CT7.png](prints/CT7.png)

![Painel Resultado com Rende &amp; Cobre Muito: 5,820 L, 12 m² por litro, 2 galões, R$ 319,80 e sobra de 1,380 L](prints/CT7.png)

**Evidência (print):** Antes: Fosco Sempre Limpo com 6,984 L, 2 galões e R$ 379,80 · [quadros/H9/CT7-q02.png](quadros/H9/CT7-q02.png)

![Antes: Fosco Sempre Limpo com 6,984 L, 2 galões e R$ 379,80](quadros/H9/CT7-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA7) e o painel lido antes e depois · [textos/CT7.txt](textos/CT7.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA7:):
  ✓  13 [chromium] › e2e/resultado.spec.ts:46:1 › CA7: Rende & Cobre Muito mostra 5,820 L, 2 galões, R$ 319,80 e sobra de 1,380 L (821ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T21:54:35Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 (Fosco Sempre Limpo)",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L."
  }
 },
 {
  "acao": "clicar em Rende & Cobre Muito",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linha_marcada": [
    "Rende & Cobre Muito"
   ],
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nRende & Cobre Muito · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n12 m² por litro, por demão\n5,820 L\nCusto estimado\nR$ 319,80\n\n2 galões de R$ 159,90. Sobram 1,380 L."
  }
 }
]
```

### CT8 · CA8 · Aprovado

**Requisito:** A escolha oferece só 1, 2 e 3 demãos; 1 fica escolhida e 2 deixa de estar escolhida.

- **Resultado:** Aprovado
- **História:** H10 · Como consumidor, quero escolher 1, 2 ou 3 demãos, para que a conta use a quantidade de demãos que vou passar.
- **Resultado esperado:** A escolha oferece só 1, 2 e 3 demãos; 1 fica escolhida e 2 deixa de estar escolhida.
- **Observado:** Na abertura, a escolha Demãos oferece 1, 2 e 3, com 2 marcada. Depois do clique em 1: só 1 marcada (aria-pressed), 2 e 3 sem marca; nenhuma outra opção. Teste da Fase 4 CA8 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Ler as opções da escolha Demãos e qual está marcada (print do antes)
3. Clicar em 1
4. Capturar o print da escolha das demãos depois do clique
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA8:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se houver opção além de 1, 2 e 3 ou o 2 continuar marcado; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Demãos com 1 marcada e 2 e 3 sem marca · [prints/CT8.png](prints/CT8.png)

![Demãos com 1 marcada e 2 e 3 sem marca](prints/CT8.png)

**Evidência (print):** Antes: Demãos 1, 2 e 3, com 2 marcada · [quadros/H10/CT8-q01.png](quadros/H10/CT8-q01.png)

![Antes: Demãos 1, 2 e 3, com 2 marcada](quadros/H10/CT8-q01.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA8) e o estado da tela lido em cada passo · [textos/CT8.txt](textos/CT8.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA8:):
  ✓   5 [chromium] › e2e/medidas-e-escolhas.spec.ts:57:1 › CA8: as demãos oferecem só 1, 2 e 3; 1 fica escolhida e 2 deixa de estar (709ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:39Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H10/CT8-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "clicar em 1 (Demãos)",
  "quadro": "quadros/H10/CT8-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "1"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT9 · CA9 · Aprovado

**Requisito:** Comprimento total e altura das paredes aparecem vazios; porta com 0,80 e 2,10; janela com 1,20 e 1,00; linha Fosco Sempre Limpo escolhida; 2 demãos escolhidas.

- **Resultado:** Aprovado
- **História:** H11 · Como consumidor, quero que a tela abra com paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo e 2 demãos, para só informar as paredes no caso comum.
- **Resultado esperado:** Comprimento total e altura das paredes aparecem vazios; porta com 0,80 e 2,10; janela com 1,20 e 1,00; linha Fosco Sempre Limpo escolhida; 2 demãos escolhidas.
- **Observado:** Na janela nova: Comprimento total e Altura das paredes vazios (valor ''), Largura e Altura da porta 0,80 e 2,10, Largura e Altura da janela 1,20 e 1,00; linha Fosco Sempre Limpo marcada; 2 demãos marcadas. Teste da Fase 4 CA9 passou.

**O que foi feito**

1. Abrir http://localhost:5173 numa janela nova do Chromium com 1440 px de largura
2. Ler os seis campos de medida: Comprimento total e Altura das paredes (sem valor digitado), Largura e Altura da porta, Largura e Altura da janela
3. Ler qual linha e qual demão estão marcadas
4. Capturar o print da tela inteira
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA9:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se qualquer valor de abertura for outro; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Topo da tela recém-aberta: paredes com 0,00 só como texto de ajuda, Fosco Sempre Limpo e 2 demãos marcadas · [prints/CT9.png](prints/CT9.png)

![Topo da tela recém-aberta: paredes com 0,00 só como texto de ajuda, Fosco Sempre Limpo e 2 demãos marcadas](prints/CT9.png)

**Evidência (print):** Mesma tela rolada: porta 0,80 e 2,10, janela 1,20 e 1,00 · [quadros/H11/CT9-q02.png](quadros/H11/CT9-q02.png)

![Mesma tela rolada: porta 0,80 e 2,10, janela 1,20 e 1,00](quadros/H11/CT9-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA9) e o estado da tela lido em cada passo · [textos/CT9.txt](textos/CT9.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA9:):
  ✓   6 [chromium] › e2e/medidas-e-escolhas.spec.ts:69:1 › CA9: ao abrir, paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos (630ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:41Z):
[
 {
  "acao": "abrir http://localhost:5173 numa janela nova (1440x720), topo da página",
  "quadro": "quadros/H11/CT9-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "mesma tela, rolada até os campos da porta e da janela",
  "quadro": "quadros/H11/CT9-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT10 · CA10 · Aprovado

**Requisito:** A tela mostra área das paredes 37,80 m², porta e janela 2,88 m² e área a pintar 34,92 m².

- **Resultado:** Aprovado
- **História:** H12 · Como consumidor, quero ver a área das paredes, a área da porta e janela e a área a pintar, para conferir o desconto da porta e da janela.
- **Resultado esperado:** A tela mostra área das paredes 37,80 m², porta e janela 2,88 m² e área a pintar 34,92 m².
- **Observado:** Com 14,00 e 2,70 e porta e janela de abertura: Área das paredes 37,80 m² (14,00 m × 2,70 m), Porta e janela 2,88 m², Área a pintar 34,92 m². Teste da Fase 4 CA10 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 no comprimento total e 2,70 na altura das paredes
3. Ler Área das paredes, Porta e janela e Área a pintar no painel Resultado e capturar o print
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA10:" (e2e/resultado.spec.ts) e guardar a saída
5. Aprovado se o esperado aparece; reprovado se qualquer área diferir; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado com 14,00 × 2,70: Área das paredes 37,80 m², Porta e janela 2,88 m², Área a pintar 34,92 m² · [prints/CT10.png](prints/CT10.png)

![Painel Resultado com 14,00 × 2,70: Área das paredes 37,80 m², Porta e janela 2,88 m², Área a pintar 34,92 m²](prints/CT10.png)

**Evidência (print):** Só o comprimento 14,00: o painel ainda pede as paredes · [quadros/H12/CT10-q02.png](quadros/H12/CT10-q02.png)

![Só o comprimento 14,00: o painel ainda pede as paredes](quadros/H12/CT10-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA10) e o estado da tela lido em cada passo · [textos/CT10.txt](textos/CT10.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA10:):
  ✓  14 [chromium] › e2e/resultado.spec.ts:57:1 › CA10: paredes 14,00 × 2,70 mostram 37,80 m², 2,88 m² e 34,92 m² (720ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:42Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H12/CT10-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 no comprimento total",
  "quadro": "quadros/H12/CT10-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 2,70 na altura das paredes",
  "quadro": "quadros/H12/CT10-q03.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT11 · CA11 · Aprovado

**Requisito:** A tela mostra a tinta necessária de 6,984 L.

- **Resultado:** Aprovado
- **História:** H13 · Como consumidor, quero ver a tinta necessária em litros, para saber quanto a área a pintar consome com a linha e as demãos escolhidas.
- **Resultado esperado:** A tela mostra a tinta necessária de 6,984 L.
- **Observado:** Com 14,00 e 2,70, Fosco Sempre Limpo e 2 demãos marcadas: Tinta necessária 6,984 L (subtexto 10 m² por litro, por demão). Teste da Fase 4 CA11 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 no comprimento total e 2,70 na altura das paredes
3. Manter Fosco Sempre Limpo e 2 demãos (confirmar que as duas estão marcadas)
4. Ler a Tinta necessária no painel Resultado e capturar o print
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA11:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se o valor ou as casas decimais diferirem; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado com Fosco Sempre Limpo · 2 demãos e Tinta necessária 6,984 L · [prints/CT11.png](prints/CT11.png)

![Painel Resultado com Fosco Sempre Limpo · 2 demãos e Tinta necessária 6,984 L](prints/CT11.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA11) e o estado da tela lido em cada passo · [textos/CT11.txt](textos/CT11.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA11:):
  ✓  15 [chromium] › e2e/resultado.spec.ts:65:1 › CA11: Fosco Sempre Limpo e 2 demãos mostram tinta necessária de 6,984 L (874ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:44Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H13/CT11-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 (Fosco Sempre Limpo e 2 demãos mantidos)",
  "quadro": "quadros/H13/CT11-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT12 · CA12 · Aprovado

**Requisito:** A tela mostra 2 galões de 3,6 L, custo de R$ 379,80 e sobra de 0,216 L.

- **Resultado:** Aprovado
- **História:** H14 · Como consumidor, quero ver quantos galões de 3,6 L comprar, arredondados para cima para nunca faltar tinta, o custo e a sobra, para comprar a quantidade certa de primeira.
- **Resultado esperado:** A tela mostra 2 galões de 3,6 L, custo de R$ 379,80 e sobra de 0,216 L.
- **Observado:** Com 14,00 e 2,70, Fosco Sempre Limpo e 2 demãos: destaque 2 galões de 3,6 L; Custo estimado R$ 379,80; detalhe 2 galões de R$ 189,90. Sobram 0,216 L. Teste da Fase 4 CA12 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 no comprimento total e 2,70 na altura das paredes, com Fosco Sempre Limpo e 2 demãos marcadas
3. Ler o destaque de galões, o Custo estimado e o detalhe do custo (Sobram ...) e capturar o print do painel Resultado
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA12:" (e2e/resultado.spec.ts) e guardar a saída
5. Aprovado se o esperado aparece; reprovado se galões, custo ou sobra diferirem; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado com 2 galões de 3,6 L, Custo estimado R$ 379,80 e detalhe Sobram 0,216 L · [prints/CT12.png](prints/CT12.png)

![Painel Resultado com 2 galões de 3,6 L, Custo estimado R$ 379,80 e detalhe Sobram 0,216 L](prints/CT12.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA12) e o estado da tela lido em cada passo · [textos/CT12.txt](textos/CT12.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA12:):
  ✓  16 [chromium] › e2e/resultado.spec.ts:71:1 › CA12: mostra 2 galões de 3,6 L, custo de R$ 379,80 e sobra de 0,216 L (808ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:45Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H14/CT12-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 (Fosco Sempre Limpo e 2 demãos)",
  "quadro": "quadros/H14/CT12-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT13 · CA13 · Aprovado

**Requisito:** A tela mostra 2 galões e custo de R$ 379,80, e não 1 galão, mesmo que os litros exibidos com 3 casas não mostrem a fração acima de 3,600.

- **Resultado:** Aprovado
- **História:** H14 · Como consumidor, quero ver quantos galões de 3,6 L comprar, arredondados para cima para nunca faltar tinta, o custo e a sobra, para comprar a quantidade certa de primeira.
- **Resultado esperado:** A tela mostra 2 galões e custo de R$ 379,80, e não 1 galão, mesmo que os litros exibidos com 3 casas (3,600 L) não mostrem a fração acima de 3,600.
- **Observado:** Porta e janela com largura 0, Fosco Sempre Limpo, 1 demão, paredes 97,30 × 0,37: Área das paredes 36,00 m², Porta e janela 0,00 m², Área a pintar 36,00 m², Tinta necessária 3,600 L; destaque 2 galões de 3,6 L; Custo estimado R$ 379,80; detalhe 2 galões de R$ 189,90. Sobram 3,600 L. Não aparece 1 galão. Teste da Fase 4 CA13 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Trocar a Largura da porta para 0 e a Largura da janela para 0 (as alturas ficam 2,10 e 1,00)
3. Clicar na demão 1 (Fosco Sempre Limpo segue escolhida)
4. Digitar 97,30 no comprimento total e 0,37 na altura das paredes (área de 36,001 m², tinta de 3,6001 L pela regra 7)
5. Ler o destaque de galões, a Tinta necessária e o Custo estimado e capturar o print do painel Resultado
6. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA13:" (e2e/resultado.spec.ts) e guardar a saída
7. Aprovado se o esperado aparece; reprovado se a tela mostrar 1 galão ou outro custo; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado com 97,30 × 0,37, 1 demão: 3,600 L, 2 galões de 3,6 L e R$ 379,80 · [prints/CT13.png](prints/CT13.png)

![Painel Resultado com 97,30 × 0,37, 1 demão: 3,600 L, 2 galões de 3,6 L e R$ 379,80](prints/CT13.png)

**Evidência (print):** Antes: porta e janela com largura 0 e 1 demão marcada · [quadros/H14/CT13-q03.png](quadros/H14/CT13-q03.png)

![Antes: porta e janela com largura 0 e 1 demão marcada](quadros/H14/CT13-q03.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA13) e o estado da tela lido em cada passo · [textos/CT13.txt](textos/CT13.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA13:):
  ✓  17 [chromium] › e2e/resultado.spec.ts:78:1 › CA13: 97,30 × 0,37 com 1 demão mostra 2 galões e R$ 379,80, não 1 galão (919ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:47Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H14/CT13-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "largura da porta 0 e largura da janela 0",
  "quadro": "quadros/H14/CT13-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0",
    "Altura da porta": "2,10",
    "Largura da janela": "0",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "clicar em 1 demão (Fosco Sempre Limpo segue escolhida)",
  "quadro": "quadros/H14/CT13-q03.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0",
    "Altura da porta": "2,10",
    "Largura da janela": "0",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "1"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 97,30 e 0,37 nas paredes",
  "quadro": "quadros/H14/CT13-q04.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "97,30",
    "Altura das paredes": "0,37",
    "Largura da porta": "0",
    "Altura da porta": "2,10",
    "Largura da janela": "0",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "1"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 1 demão\n\nÁrea das paredes\n97,30 m × 0,37 m\n36,00 m²\nPorta e janela\ndescontadas da área\n0,00 m²\nÁrea a pintar\n36,00 m²\nTinta necessária\n10 m² por litro, por demão\n3,600 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 3,600 L."
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT14 · CA14 · Aprovado

**Requisito:** Sem nenhum clique a mais, em menos de 1 segundo a tela passa a mostrar 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L; não há botão de calcular na tela.

- **Resultado:** Aprovado
- **História:** H15 · Como consumidor, quero que o resultado se atualize sozinho quando mudo qualquer campo ou escolha, sem botão de calcular, para comparar linhas e demãos na hora.
- **Resultado esperado:** Sem nenhum clique a mais, em menos de 1 segundo a tela passa a mostrar 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L; não há botão de calcular na tela.
- **Observado:** Antes: 6,984 L, 2 galões, R$ 379,80, sobra 0,216 L. Nenhum botão com o texto Calcular na tela (botões: 3 de linha, 3 de demãos e LIMPAR). Só com o clique em Toque Fosco Completo, a Tinta necessária passou a 7,760 L em 8,7 ms (performance.now); painel com 3 galões de 3,6 L, R$ 659,70 e 3 galões de R$ 219,90. Sobram 3,040 L. Teste da Fase 4 CA14 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px e digitar 14,00 e 2,70 nas paredes; conferir 6,984 L, 2 galões, R$ 379,80 e sobra de 0,216 L (print do antes)
2. Procurar na tela um botão Calcular (não deve existir)
3. Marcar o instante da mudança e clicar em Toque Fosco Completo, sem mais nenhuma mudança nem clique; medir até o painel mostrar 7,760 L (performance.now num script do navegador ou gravação de desempenho)
4. Capturar o print do painel Resultado depois da mudança e anotar o tempo medido
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA14:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece em menos de 1 segundo; reprovado se o valor diferir, o tempo chegar a 1 segundo ou houver botão de calcular; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado depois do clique em Toque Fosco Completo: 7,760 L, 3 galões, R$ 659,70, sobra 3,040 L · [prints/CT14.png](prints/CT14.png)

![Painel Resultado depois do clique em Toque Fosco Completo: 7,760 L, 3 galões, R$ 659,70, sobra 3,040 L](prints/CT14.png)

**Evidência (print):** Antes: Fosco Sempre Limpo com 6,984 L, 2 galões, R$ 379,80 e sobra 0,216 L · [quadros/H15/CT14-q02.png](quadros/H15/CT14-q02.png)

![Antes: Fosco Sempre Limpo com 6,984 L, 2 galões, R$ 379,80 e sobra 0,216 L](quadros/H15/CT14-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA14) e o estado da tela lido em cada passo, com o tempo medido · [textos/CT14.txt](textos/CT14.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA14:):
  ✓  18 [chromium] › e2e/resultado.spec.ts:89:1 › CA14: escolher Toque Fosco Completo mostra em menos de 1 s 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L (883ms)
  28 passed (14.4s)

Medição de tempo no navegador (performance.now, do clique até a Tinta necessária mostrar 7,760 L): 8.7 ms (clique em Toque Fosco Completo)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:49Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H15/CT14-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 (Fosco Sempre Limpo, 2 demãos)",
  "quadro": "quadros/H15/CT14-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "clicar em Toque Fosco Completo (tempo medido até 7,760 L: 8.7 ms)",
  "quadro": "quadros/H15/CT14-q03.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Toque Fosco Completo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n3 galões de 3,6 L\n\nToque Fosco Completo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n9 m² por litro, por demão\n7,760 L\nCusto estimado\nR$ 659,70\n\n3 galões de R$ 219,90. Sobram 3,040 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT15 · CA15 · Aprovado

**Requisito:** Sem nenhum clique a mais, em menos de 1 segundo a tela passa a mostrar 11,640 L, 4 galões, R$ 879,60 e sobra de 2,760 L.

- **Resultado:** Aprovado
- **História:** H15 · Como consumidor, quero que o resultado se atualize sozinho quando mudo qualquer campo ou escolha, sem botão de calcular, para comparar linhas e demãos na hora.
- **Resultado esperado:** Sem nenhum clique a mais, em menos de 1 segundo a tela passa a mostrar 11,640 L, 4 galões, R$ 879,60 e sobra de 2,760 L.
- **Observado:** Antes: Toque Fosco Completo e 2 demãos com 7,760 L, 3 galões, R$ 659,70, sobra 3,040 L. Só com o clique em 3 demãos, a Tinta necessária passou a 11,640 L em 12,3 ms (performance.now); painel com 4 galões de 3,6 L, R$ 879,60 e 4 galões de R$ 219,90. Sobram 2,760 L. Teste da Fase 4 CA15 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px, digitar 14,00 e 2,70 nas paredes e clicar em Toque Fosco Completo; conferir 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L (print do antes)
2. Marcar o instante da mudança e clicar em 3 demãos, sem mais nenhuma mudança nem clique; medir até o painel mostrar 11,640 L (performance.now num script do navegador ou gravação de desempenho)
3. Capturar o print do painel Resultado depois da mudança e anotar o tempo medido
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA15:" (e2e/resultado.spec.ts) e guardar a saída
5. Aprovado se o esperado aparece em menos de 1 segundo; reprovado se o valor diferir ou o tempo chegar a 1 segundo; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado depois do clique em 3 demãos: 11,640 L, 4 galões, R$ 879,60, sobra 2,760 L · [prints/CT15.png](prints/CT15.png)

![Painel Resultado depois do clique em 3 demãos: 11,640 L, 4 galões, R$ 879,60, sobra 2,760 L](prints/CT15.png)

**Evidência (print):** Antes: Toque Fosco Completo e 2 demãos com 7,760 L, 3 galões, R$ 659,70 e sobra 3,040 L · [quadros/H15/CT15-q02.png](quadros/H15/CT15-q02.png)

![Antes: Toque Fosco Completo e 2 demãos com 7,760 L, 3 galões, R$ 659,70 e sobra 3,040 L](quadros/H15/CT15-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA15) e o estado da tela lido em cada passo, com o tempo medido · [textos/CT15.txt](textos/CT15.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA15:):
  ✓  19 [chromium] › e2e/resultado.spec.ts:105:1 › CA15: escolher 3 demãos mostra em menos de 1 s 11,640 L, 4 galões, R$ 879,60 e sobra de 2,760 L (878ms)
  28 passed (14.4s)

Medição de tempo no navegador (performance.now, do clique até a Tinta necessária mostrar 11,640 L): 12.3 ms (clique em 3 demãos)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:50Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H15/CT15-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 e clicar em Toque Fosco Completo",
  "quadro": "quadros/H15/CT15-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Toque Fosco Completo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n3 galões de 3,6 L\n\nToque Fosco Completo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n9 m² por litro, por demão\n7,760 L\nCusto estimado\nR$ 659,70\n\n3 galões de R$ 219,90. Sobram 3,040 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "clicar em 3 demãos (tempo medido até 11,640 L: 12.3 ms)",
  "quadro": "quadros/H15/CT15-q03.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Toque Fosco Completo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "3"
   ],
   "painel_resultado": "Resultado\n\n4 galões de 3,6 L\n\nToque Fosco Completo · 3 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n9 m² por litro, por demão\n11,640 L\nCusto estimado\nR$ 879,60\n\n4 galões de R$ 219,90. Sobram 2,760 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT16 · CA16 · Aprovado

**Requisito:** As áreas aparecem como 37,80 m², 2,88 m² e 34,92 m²; a tinta necessária como 6,984 L; a sobra como 0,216 L; o custo como R$ 379,80: vírgula decimal, áreas com 2 casas e m², litros com 3 casas e L, custo com R$ e 2 casas.

- **Resultado:** Aprovado
- **História:** H16 · Como consumidor, quero ver os números em formato brasileiro (vírgula decimal, áreas com 2 casas e m², litros com 3 casas e L, custo em R$ com 2 casas), para ler o resultado sem confusão.
- **Resultado esperado:** As áreas aparecem como 37,80 m², 2,88 m² e 34,92 m²; a tinta necessária como 6,984 L; a sobra como 0,216 L; o custo como R$ 379,80: vírgula decimal, áreas com 2 casas e m², litros com 3 casas e L, custo com R$ e 2 casas.
- **Observado:** Com 14,00 e 2,70: Área das paredes 37,80 m², Porta e janela 2,88 m², Área a pintar 34,92 m², Tinta necessária 6,984 L, Custo estimado R$ 379,80, detalhe Sobram 0,216 L: vírgula decimal em todos, áreas com 2 casas e m², litros com 3 casas e L, custo com R$ e 2 casas. Teste da Fase 4 CA16 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 no comprimento total e 2,70 na altura das paredes
3. Ler no painel Resultado a Área das paredes, Porta e janela, Área a pintar, Tinta necessária, o Custo estimado e o detalhe com a sobra; conferir vírgula decimal, casas e unidade de cada número
4. Capturar o print do painel Resultado
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA16:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se algum número tiver ponto decimal, outra quantidade de casas ou unidade; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado com 37,80 m², 2,88 m², 34,92 m², 6,984 L, R$ 379,80 e Sobram 0,216 L · [prints/CT16.png](prints/CT16.png)

![Painel Resultado com 37,80 m², 2,88 m², 34,92 m², 6,984 L, R$ 379,80 e Sobram 0,216 L](prints/CT16.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA16) e o estado da tela lido em cada passo · [textos/CT16.txt](textos/CT16.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA16:):
  ✓  20 [chromium] › e2e/resultado.spec.ts:121:1 › CA16: números em formato brasileiro (37,80 m², 2,88 m², 34,92 m², 6,984 L, 0,216 L, R$ 379,80) (793ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:52Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H16/CT16-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 (Fosco Sempre Limpo, 2 demãos)",
  "quadro": "quadros/H16/CT16-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT17 · CA17 · Aprovado

**Requisito:** Nenhum valor de resultado aparece e a tela mostra a mensagem "Informe o comprimento total e a altura das paredes para ver o resultado."

- **Resultado:** Aprovado
- **História:** H17 · Como consumidor, quero que, sem o comprimento ou a altura das paredes (vazio ou zero), a tela não mostre resultado e me peça para informar as paredes.
- **Resultado esperado:** Nenhum valor de resultado aparece e a tela mostra a mensagem "Informe o comprimento total e a altura das paredes para ver o resultado."
- **Observado:** Na janela nova, com as paredes vazias, o painel mostra só Resultado e a mensagem Informe o comprimento total e a altura das paredes para ver o resultado.; nenhum galão, área, tinta, custo ou sobra. Teste da Fase 4 CA17 passou.

**O que foi feito**

1. Abrir http://localhost:5173 numa janela nova do Chromium com 1440 px de largura; as paredes vêm vazias
2. Olhar o painel Resultado: procurar qualquer valor (galões, áreas, tinta, custo) e ler a mensagem
3. Capturar o print do painel Resultado
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA17:" (e2e/resultado.spec.ts) e guardar a saída
5. Aprovado se o esperado aparece; reprovado se algum valor de resultado aparecer ou a mensagem diferir; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Painel Resultado na abertura, só com a mensagem pedindo as paredes · [prints/CT17.png](prints/CT17.png)

![Painel Resultado na abertura, só com a mensagem pedindo as paredes](prints/CT17.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA17) e o estado da tela lido em cada passo · [textos/CT17.txt](textos/CT17.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA17:):
  ✓  21 [chromium] › e2e/resultado.spec.ts:131:1 › CA17: ao abrir, com paredes vazias, nenhum valor aparece e a tela pede as paredes (522ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:54Z):
[
 {
  "acao": "abrir http://localhost:5173 numa janela nova (1440x720), paredes vazias",
  "quadro": "quadros/H17/CT17-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT18 · CA18 · Aprovado

**Requisito:** Os valores de resultado somem e a tela mostra a mensagem "Informe o comprimento total e a altura das paredes para ver o resultado."

- **Resultado:** Aprovado
- **História:** H17 · Como consumidor, quero que, sem o comprimento ou a altura das paredes (vazio ou zero), a tela não mostre resultado e me peça para informar as paredes.
- **Resultado esperado:** Os valores de resultado somem e a tela mostra a mensagem "Informe o comprimento total e a altura das paredes para ver o resultado."
- **Observado:** Com 14,00 e 2,70 o resultado aparecia (6,984 L, 2 galões, R$ 379,80). Depois de trocar a altura das paredes para 0: o painel mostra só Resultado e a mensagem Informe o comprimento total e a altura das paredes para ver o resultado.; nenhum valor; os campos continuam com 14,00 e 0. Teste da Fase 4 CA18 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px e digitar 14,00 no comprimento total e 2,70 na altura das paredes; conferir o resultado na tela (print do antes)
2. Trocar a altura das paredes para 0 (apagar o campo e digitar 0)
3. Olhar o painel Resultado: procurar qualquer valor e ler a mensagem; conferir que 14,00 e 0 continuam nos campos
4. Capturar o print da tela
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA18:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se algum valor continuar visível ou a mensagem diferir; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Altura das paredes 0 e o painel só com a mensagem pedindo as paredes · [prints/CT18.png](prints/CT18.png)

![Altura das paredes 0 e o painel só com a mensagem pedindo as paredes](prints/CT18.png)

**Evidência (print):** Antes: 14,00 × 2,70 com o resultado (6,984 L, 2 galões, R$ 379,80) · [quadros/H17/CT18-q02.png](quadros/H17/CT18-q02.png)

![Antes: 14,00 × 2,70 com o resultado (6,984 L, 2 galões, R$ 379,80)](quadros/H17/CT18-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA18) e o estado da tela lido em cada passo · [textos/CT18.txt](textos/CT18.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA18:):
  ✓  22 [chromium] › e2e/resultado.spec.ts:138:1 › CA18: altura das paredes 0 some com os valores e mostra o pedido das paredes (1.1s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:29:55Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H17/CT18-q01.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "digitar 14,00 e 2,70",
  "quadro": "quadros/H17/CT18-q02.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 },
 {
  "acao": "trocar a altura das paredes para 0",
  "quadro": "quadros/H17/CT18-q03.png",
  "estado": {
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "0",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "botoes_calcular": 0
  }
 }
]
```

### CT19 · CA19 · Aprovado

**Requisito:** Nenhum valor de resultado aparece e a tela mostra a mensagem "A porta e a janela somam mais que as paredes. Revise as medidas."

- **Resultado:** Aprovado
- **História:** H18 · Como consumidor, quero que, quando a porta e a janela somam área igual ou maior que a das paredes, a tela não mostre resultado e me peça para revisar as medidas.
- **Resultado esperado:** Nenhum valor de resultado aparece e a tela mostra a mensagem "A porta e a janela somam mais que as paredes. Revise as medidas."
- **Observado:** Com 1,00 no comprimento total e 1,00 na altura (porta 0,80 × 2,10 e janela 1,20 × 1,00 de abertura), o painel Resultado mostra só "Resultado" e a mensagem "A porta e a janela somam mais que as paredes. Revise as medidas."; nenhum valor de resultado (o bloco valores-resultado não existe). Teste da Fase 4 CA19 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 1,00 no comprimento total e 1,00 na altura das paredes (1,00 m² contra 2,88 m² de porta e janela)
3. Olhar o painel Resultado: procurar qualquer valor e ler a mensagem
4. Capturar o print do painel Resultado
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA19:" (e2e/resultado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se algum valor aparecer ou a mensagem diferir; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Paredes 1,00 × 1,00 e o painel Resultado só com a mensagem de porta e janela · [prints/CT19.png](prints/CT19.png)

![Paredes 1,00 × 1,00 e o painel Resultado só com a mensagem de porta e janela](prints/CT19.png)

**Evidência (print):** Antes: abertura com porta 0,80 × 2,10, janela 1,20 × 1,00 e o pedido das paredes · [quadros/H18/CT19-q01.png](quadros/H18/CT19-q01.png)

![Antes: abertura com porta 0,80 × 2,10, janela 1,20 × 1,00 e o pedido das paredes](quadros/H18/CT19-q01.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA19) e o estado da tela lido em cada passo · [textos/CT19.txt](textos/CT19.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA19:):
  ✓  23 [chromium] › e2e/resultado.spec.ts:147:1 › CA19: paredes 1,00 × 1,00 com porta e janela de abertura mostram o aviso de porta e janela (910ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:35:38Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H18/CT19-q01.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 1,00 no Comprimento total das paredes",
  "quadro": "quadros/H18/CT19-q02.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "1,00",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 1,00 na Altura das paredes",
  "quadro": "quadros/H18/CT19-q03.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento t
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT20 · CA20 · Aprovado

**Requisito:** Nenhum valor de resultado aparece e a tela mostra a mensagem "A porta e a janela somam mais que as paredes. Revise as medidas."

- **Resultado:** Aprovado
- **História:** H18 · Como consumidor, quero que, quando a porta e a janela somam área igual ou maior que a das paredes, a tela não mostre resultado e me peça para revisar as medidas.
- **Resultado esperado:** Nenhum valor de resultado aparece e a tela mostra a mensagem "A porta e a janela somam mais que as paredes. Revise as medidas."
- **Observado:** Com a largura da janela 0 (altura 1,00), porta 0,80 × 2,10 e paredes 1,68 × 1,00, o painel Resultado mostra só "Resultado" e a mensagem "A porta e a janela somam mais que as paredes. Revise as medidas."; nenhum valor de resultado, nem área a pintar zero. Teste da Fase 4 CA20 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Trocar a Largura da janela para 0 (apagar o campo e digitar 0); a porta segue 0,80 × 2,10
3. Digitar 1,68 no comprimento total e 1,00 na altura das paredes (1,68 m², igual à área da porta e janela)
4. Olhar o painel Resultado: procurar qualquer valor e ler a mensagem
5. Capturar o print do painel Resultado
6. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA20:" (e2e/resultado.spec.ts) e guardar a saída
7. Aprovado se o esperado aparece; reprovado se algum valor aparecer (área a pintar zero inclusive) ou a mensagem diferir; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Paredes 1,68 × 1,00, janela com largura 0 e o painel Resultado só com a mensagem de porta e janela · [prints/CT20.png](prints/CT20.png)

![Paredes 1,68 × 1,00, janela com largura 0 e o painel Resultado só com a mensagem de porta e janela](prints/CT20.png)

**Evidência (print):** Antes: largura da janela 0, porta 0,80 × 2,10 e paredes vazias · [quadros/H18/CT20-q02.png](quadros/H18/CT20-q02.png)

![Antes: largura da janela 0, porta 0,80 × 2,10 e paredes vazias](quadros/H18/CT20-q02.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA20) e o estado da tela lido em cada passo · [textos/CT20.txt](textos/CT20.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA20:):
  ✓  24 [chromium] › e2e/resultado.spec.ts:154:1 › CA20: paredes 1,68 × 1,00 iguais à porta 0,80 × 2,10 (janela 0) mostram o aviso de porta e janela (1.1s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:36:11Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H18/CT20-q01.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "trocar a Largura da janela para 0",
  "quadro": "quadros/H18/CT20-q02.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "0",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 1,68 no Comprimento total das paredes",
  "quadro": "quadros/H18/CT20-q03.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento tot
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT21 · CA21 · Aprovado

**Requisito:** A tela volta a Fosco Sempre Limpo, 2 demãos, paredes vazias, porta 0,80 × 2,10 e janela 1,20 × 1,00.

- **Resultado:** Aprovado
- **História:** H19 · Como consumidor, quero um botão Limpar que volte a tela ao estado de abertura, para recomeçar a conta de outro cômodo.
- **Resultado esperado:** A tela volta a Fosco Sempre Limpo, 2 demãos, paredes vazias, porta 0,80 × 2,10 e janela 1,20 × 1,00.
- **Observado:** Antes do clique: paredes 14,00 e 2,70, porta 1,00 e 2,20, janela 1,50 e 1,20, Toque Fosco Completo e 3 demãos marcadas, painel com 4 galões de 3,6 L. Depois de LIMPAR: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, só Fosco Sempre Limpo e só 2 marcadas (aria-pressed), painel com o pedido das paredes. Teste da Fase 4 CA21 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 e 2,70 nas paredes; trocar a porta para 1,00 e 2,20 e a janela para 1,50 e 1,20
3. Clicar em Toque Fosco Completo e em 3 demãos; capturar o print da tela preenchida (o antes)
4. Clicar em LIMPAR
5. Ler os seis campos, a linha e a demão marcadas e o painel Resultado; capturar o print da tela (o depois)
6. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA21:" (e2e/medidas-e-escolhas.spec.ts) e guardar a saída
7. Aprovado se o esperado aparece; reprovado se qualquer valor de abertura for outro; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Depois de LIMPAR: paredes com 0,00 só como texto de ajuda, porta 0,80 e 2,10, janela 1,20 e 1,00, 2 demãos marcadas · [prints/CT21.png](prints/CT21.png)

![Depois de LIMPAR: paredes com 0,00 só como texto de ajuda, porta 0,80 e 2,10, janela 1,20 e 1,00, 2 demãos marcadas](prints/CT21.png)

**Evidência (print):** Antes: 14,00 × 2,70, porta 1,00 × 2,20, janela 1,50 × 1,20, Toque Fosco Completo e 3 demãos, com 4 galões · [quadros/H19/CT21-q05.png](quadros/H19/CT21-q05.png)

![Antes: 14,00 × 2,70, porta 1,00 × 2,20, janela 1,50 × 1,20, Toque Fosco Completo e 3 demãos, com 4 galões](quadros/H19/CT21-q05.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA21) e o estado da tela lido em cada passo · [textos/CT21.txt](textos/CT21.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA21:):
  ✓   7 [chromium] › e2e/medidas-e-escolhas.spec.ts:77:1 › CA21: Limpar volta a Fosco Sempre Limpo, 2 demãos, paredes vazias, porta 0,80 × 2,10 e janela 1,20 × 1,00 (1.2s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:36:13Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H19/CT21-q01.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 nas paredes",
  "quadro": "quadros/H19/CT21-q02.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "valores_resultado_presentes": true,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [
    "conta"
   ],
   "loc
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT22 · CA22 · Aprovado

**Requisito:** A tela abre com paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo e 2 demãos; nenhum dos valores informados antes reaparece.

- **Resultado:** Aprovado
- **História:** H20 · Como consumidor, quero usar a calculadora sem login e sem informar dado pessoal, e que nada do que informei fique guardado depois de fechar ou recarregar a página.
- **Resultado esperado:** A tela abre com paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo e 2 demãos; nenhum dos valores informados antes reaparece.
- **Observado:** Antes de recarregar: 14,00 × 2,70, Toque Fosco Completo e 3 demãos, painel com 4 galões de 3,6 L. Depois de recarregar: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos, painel só com o pedido das paredes; localStorage e sessionStorage com 0 itens e sem cookie. Teste da Fase 4 CA22 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 e 2,70 nas paredes, clicar em Toque Fosco Completo e em 3 demãos (print do antes)
3. Recarregar a página (F5)
4. Ler os seis campos, a linha, a demão e o painel Resultado; capturar o print da tela depois de recarregar
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA22:" (e2e/nada-guardado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se qualquer valor informado reaparecer; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Depois de recarregar: paredes vazias, Fosco Sempre Limpo e 2 demãos, painel com o pedido das paredes · [prints/CT22.png](prints/CT22.png)

![Depois de recarregar: paredes vazias, Fosco Sempre Limpo e 2 demãos, painel com o pedido das paredes](prints/CT22.png)

**Evidência (print):** Antes: 14,00 × 2,70, Toque Fosco Completo e 3 demãos, com 4 galões · [quadros/H20/CT22-q03.png](quadros/H20/CT22-q03.png)

![Antes: 14,00 × 2,70, Toque Fosco Completo e 3 demãos, com 4 galões](quadros/H20/CT22-q03.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA22) e o estado da tela lido em cada passo · [textos/CT22.txt](textos/CT22.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA22:):
  ✓   8 [chromium] › e2e/nada-guardado.spec.ts:28:1 › CA22: recarregar a página volta à abertura, sem nenhum valor informado antes (1.2s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:36:15Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H20/CT22-q01.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 nas paredes",
  "quadro": "quadros/H20/CT22-q02.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "valores_resultado_presentes": true,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [
    "conta"
   ],
   "localStorage_itens": 0,
   "sessionSt
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT23 · CA23 · Aprovado

**Requisito:** A tela abre com paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo e 2 demãos; nenhum dos valores informados antes reaparece.

- **Resultado:** Aprovado
- **História:** H20 · Como consumidor, quero usar a calculadora sem login e sem informar dado pessoal, e que nada do que informei fique guardado depois de fechar ou recarregar a página.
- **Resultado esperado:** A tela abre com paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo e 2 demãos; nenhum dos valores informados antes reaparece.
- **Observado:** Antes de fechar a aba: 14,00 × 2,70, Toque Fosco Completo e 3 demãos, painel com 4 galões de 3,6 L. Na aba nova da mesma janela: paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos, painel só com o pedido das paredes; nenhum valor informado reapareceu. Teste da Fase 4 CA23 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px
2. Digitar 14,00 e 2,70 nas paredes, clicar em Toque Fosco Completo e em 3 demãos (print do antes)
3. Fechar a aba e abrir http://localhost:5173 de novo numa aba nova da mesma janela do Chromium
4. Ler os seis campos, a linha, a demão e o painel Resultado; capturar o print da tela da aba nova
5. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA23:" (e2e/nada-guardado.spec.ts) e guardar a saída
6. Aprovado se o esperado aparece; reprovado se qualquer valor informado reaparecer; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Aba nova depois de fechar a anterior: paredes vazias, Fosco Sempre Limpo e 2 demãos, painel com o pedido das paredes · [prints/CT23.png](prints/CT23.png)

![Aba nova depois de fechar a anterior: paredes vazias, Fosco Sempre Limpo e 2 demãos, painel com o pedido das paredes](prints/CT23.png)

**Evidência (print):** Antes: 14,00 × 2,70, Toque Fosco Completo e 3 demãos, com 4 galões · [quadros/H20/CT23-q03.png](quadros/H20/CT23-q03.png)

![Antes: 14,00 × 2,70, Toque Fosco Completo e 3 demãos, com 4 galões](quadros/H20/CT23-q03.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA23) e o estado da tela lido em cada passo · [textos/CT23.txt](textos/CT23.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA23:):
  ✓   9 [chromium] › e2e/nada-guardado.spec.ts:36:1 › CA23: fechar a aba e abrir a página de novo volta à abertura (1.6s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:36:18Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720)",
  "quadro": "quadros/H20/CT23-q01.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 14,00 e 2,70 nas paredes",
  "quadro": "quadros/H20/CT23-q02.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "valores_resultado_presentes": true,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [
    "conta"
   ],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT24 · CA24 · Aprovado

**Requisito:** O resultado aparece sem que nenhuma tela ou campo peça login, conta, senha ou dado pessoal da pessoa em nenhum momento.

- **Resultado:** Aprovado
- **História:** H20 · Como consumidor, quero usar a calculadora sem login e sem informar dado pessoal, e que nada do que informei fique guardado depois de fechar ou recarregar a página.
- **Resultado esperado:** O resultado aparece sem que nenhuma tela ou campo peça login, conta, senha ou dado pessoal da pessoa em nenhum momento.
- **Observado:** Em todos os passos a tela tem só os seis campos de medida (texto, autocomplete off), os botões das 3 linhas, 1, 2, 3 e LIMPAR; nenhum campo de senha, e-mail ou telefone e nenhum texto de login, senha, cadastro ou dado pessoal. Com 14,00 × 2,70 o painel mostra 2 galões de 3,6 L, 6,984 L, R$ 379,80 e Sobram 0,216 L. Teste da Fase 4 CA24 passou.

**O que foi feito**

1. Abrir http://localhost:5173 numa janela nova do Chromium com 1440 px de largura e olhar a tela inteira atrás de qualquer login, conta, senha ou campo de dado pessoal
2. Fazer a conta do exemplo conferido: digitar 14,00 e 2,70 nas paredes, com porta e janela de abertura, Fosco Sempre Limpo e 2 demãos, até ver o resultado (6,984 L, 2 galões, R$ 379,80)
3. A cada passo, conferir que nenhuma tela ou campo pede login, conta, senha ou dado pessoal; capturar o print da tela com o resultado
4. Rodar o teste da Fase 4: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA24:" (e2e/nada-guardado.spec.ts) e guardar a saída
5. Aprovado se o resultado aparece sem nenhum pedido de login ou dado pessoal; reprovado se algum aparecer; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Resultado do exemplo conferido: 2 galões de 3,6 L, 6,984 L e R$ 379,80, sem nenhum campo de login ou dado pessoal · [prints/CT24.png](prints/CT24.png)

![Resultado do exemplo conferido: 2 galões de 3,6 L, 6,984 L e R$ 379,80, sem nenhum campo de login ou dado pessoal](prints/CT24.png)

**Evidência (print):** Antes: tela recém-aberta, sem login nem pedido de dado pessoal · [quadros/H20/CT24-q01.png](quadros/H20/CT24-q01.png)

![Antes: tela recém-aberta, sem login nem pedido de dado pessoal](quadros/H20/CT24-q01.png)

**Evidência (texto):** Comando e trecho da saída da Fase 4 (CA24) e o estado da tela lido em cada passo · [textos/CT24.txt](textos/CT24.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA24:):
  ✓  10 [chromium] › e2e/nada-guardado.spec.ts:48:1 › CA24: o exemplo conferido mostra o resultado sem pedir login, conta, senha ou dado pessoal (810ms)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:36:20Z):
[
 {
  "acao": "abrir http://localhost:5173 numa janela nova (1440x720)",
  "quadro": "quadros/H20/CT24-q01.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 14,00 no Comprimento total das paredes",
  "quadro": "quadros/H20/CT24-q02.png",
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "digitar 2,70 na Altura das paredes (porta e janela de abertura, Fosco Sempre Limpo, 2 demãos)",
  "quadro": "quadros/H20/CT24-q03.png",
  
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT25 · CA25 · Reprovado

**Requisito:** A tela tem os mesmos blocos, campos, rótulos, escolhas, aviso e botão Limpar da imagem, na mesma ordem e disposição; só os números podem diferir, porque os da imagem são ilustração.

- **Resultado:** Reprovado
- **História:** H21 · Como Sponsor, quero que a tela siga as duas imagens do protótipo da pasta da iniciativa (tela-calculadora-vazia.png e tela-calculadora-preenchida.png), conferida no Chromium a 1440 px de largura; os números das imagens são só ilustração do formato.
- **Resultado esperado:** A tela tem os mesmos blocos, campos, rótulos, escolhas, aviso e botão Limpar da imagem tela-calculadora-vazia.png, na mesma ordem e disposição; cada seção T1-S11 a T1-S13 é igual às suas linhas e ao Material M2 pelo valor computado: campos das paredes vazios com 0,00 como texto de ajuda em #999999, painel Resultado de x 821 a 1303 e y 312 a 476 com fundo #f7f7f7 e só a mensagem pedindo as paredes; só os números podem diferir, porque os da imagem são ilustração.
- **Observado:** No Chromium a 1440 px, estado de abertura: paredes vazias com o texto de ajuda 0,00 em #999999 (a partir de x 179 e x 484), porta 0,80 × 2,10 e janela 1,20 × 1,00 em #000000; digitar 1 some com o 0,00 sem mensagem de erro; painel Resultado de x 821 a 1303 e y 312 a 476, fundo #f7f7f7, borda 1 px #e8e8e8, só com Resultado e a mensagem em #666666 em duas linhas (a 1ª termina em para), borda inferior 40 px abaixo da 2ª linha e #ffffff abaixo. Com 14,00 × 2,70 e altura 0, só o painel troca para a mensagem, 14,00 e 0 continuam nos campos e Rende &amp; Cobre Muito e 1 demão ficam destacados. T1-S11-L1 difere: fora das duas regiões, a captura não é igual a M2 em linhas de 1 e 2 px: sublinhado do item ativo em x 831 a 970 (M2 830 a 969), borda direita da 3ª pílula da linha em x 755 (M2 756) e divisores do cartão em y 573, 718 e 863 (M2 574, 719 e 864). As outras 11 linhas conferem. Teste da Fase 4 CA25: 1 passed.
- **Defeitos:** DF1, DF2, DF3

**O que foi feito**

1. Abrir http://localhost:5173 numa janela nova do Chromium com 1440 px de largura e capturar a página inteira (1160 px de altura); abrir lado a lado a imagem .factor/iniciativas/sd-tc04-uc-01/prototipo/tela-calculadora-vazia.png
2. T1-S11-L1: capturar também a página com 14,00 × 2,70 e fazer a diferença pixel a pixel entre os dois estados; a caixa da diferença deve ficar só em x 178 a 514, y 670 a 684 (campos das paredes) e x 821 a 1304, y 397 a 896 (painel Resultado); tudo fora disso, incluindo cabeçalho, navegação, abertura da página e cartão, igual ao estado preenchido
3. T1-S11-L2: com 14,00 × 2,70, mudar a altura para 0 e conferir que só o painel Resultado troca o resultado pela mensagem; campos, linha e demãos mantêm o que a pessoa digitou ou escolheu (14,00 e 0 continuam nos campos); depois escolher Rende &amp; Cobre Muito e 1 demão e conferir que a nova escolha fica destacada
4. T1-S12-L1 e L2: nos campos Comprimento total das paredes e Altura das paredes, ler o texto de ajuda 0,00 (campos vazios) e a cor computada #999999, algarismos com 10 px a partir de x 179 e x 484, y 671 a 682
5. T1-S12-L3: ler os campos da porta (0,80 e 2,10) e da janela (1,20 e 1,00) em #000000 (mais escuros que o 0,00 das paredes)
6. T1-S12-L4: digitar 1 no comprimento total e conferir que o 0,00 some e nenhuma mensagem de erro aparece junto aos campos das paredes; apagar o campo para voltar ao estado vazio
7. T1-S13-L1 e L5: medir a caixa do painel Resultado (x 821 a 1303, y 312 a 476, 165 px de altura), fundo #f7f7f7, borda 1 px #e8e8e8, e a borda inferior em y 476, 40 px abaixo da 2ª linha da mensagem, com #ffffff abaixo até y 1159
8. T1-S13-L2: ler o título Resultado em #000000, x 851, y 348 a 363
9. T1-S13-L3 e L4: ler o texto "Informe o comprimento total e a altura das paredes para ver o resultado." em #666666, maiúscula I com 10 px (y 405 a 414), em duas linhas: a 1ª termina em para (x 851 a 1269, y 404 a 417) e a 2ª é ver o resultado. (x 849 a 962, y 426 a 436)
10. T1-S13-L6: conferir que não há no painel destaque de galões, linha da seleção, item de área ou de tinta, traço preto, custo nem detalhe
11. Capturar o print de cada seção (T1-S11, T1-S12, T1-S13) e anotar o valor computado ao lado do valor esperado de cada linha
12. Rodar o teste da Fase 4 como apoio: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA25:" (e2e/tela.spec.ts) e guardar a saída
13. Aprovado se cada seção é igual às linhas da Especificação e ao Material M2 (textos, cores, caixas e bordas; só os números podem diferir); reprovado se uma linha diferir, registrando o valor computado; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Tela no estado de abertura no Chromium a 1440 × 1160: paredes com 0,00 e painel só com a mensagem · [prints/CT25.png](prints/CT25.png)

![Tela no estado de abertura no Chromium a 1440 × 1160: paredes com 0,00 e painel só com a mensagem](prints/CT25.png)

**Evidência (print):** T1-S11: M2 (esquerda) e a captura (direita), lado a lado, reduzidas à metade · [prints/CT25-T1-S11.png](prints/CT25-T1-S11.png)

![T1-S11: M2 (esquerda) e a captura (direita), lado a lado, reduzidas à metade](prints/CT25-T1-S11.png)

**Evidência (print):** T1-S12: campos das paredes em M2 (acima) e na captura (abaixo) · [prints/CT25-T1-S12.png](prints/CT25-T1-S12.png)

![T1-S12: campos das paredes em M2 (acima) e na captura (abaixo)](prints/CT25-T1-S12.png)

**Evidência (print):** T1-S13: painel Resultado com a mensagem em M2 (acima) e na captura (abaixo) · [prints/CT25-T1-S13.png](prints/CT25-T1-S13.png)

![T1-S13: painel Resultado com a mensagem em M2 (acima) e na captura (abaixo)](prints/CT25-T1-S13.png)

**Evidência (print):** Com 14,00 e altura 0: painel com a mensagem e os campos com 14,00 e 0 · [quadros/H21/CT25-q04.png](quadros/H21/CT25-q04.png)

![Com 14,00 e altura 0: painel com a mensagem e os campos com 14,00 e 0](quadros/H21/CT25-q04.png)

**Evidência (texto):** Valor computado e medida em pixels de cada linha T1-S11 a T1-S13, na captura e em M2 · [textos/CT25-estilo.json](textos/CT25-estilo.json)

```
{
 "caso": "CT25",
 "especificacao_tela": "80d34e71-b133-4f96-881b-99e7cb8a453f",
 "material": "M2 tela-calculadora-vazia.png",
 "captura": "prints/CT25.png",
 "linhas": [
  {
   "linha": "T1-S11-L1",
   "esperado": "diferença entre os dois estados só em x 178 a 514, y 670 a 684 e x 821 a 1304, y 397 a 896; fora disso igual a M1 e às linhas de T1-S01 a T1-S06 e T1-S08",
   "medido": {
    "diferenca_M1_M2_fora_das_regioes(px,>40)": [
     0,
     null
    ],
    "caixa_diferenca_captura_vazia_x_preenchida": [
     178,
     1303,
     396,
     895
    ],
    "diferenca_captura_fora_das_regioes(px)": [
     6,
     [
      941,
      1059,
      396,
      396
     ]
    ],
    "linhas_de_T1-S01_a_T1-S06_no_estado_vazio": {
     "sublinhado_y110": [
      [
       831,
       970
      ]
     ],
     "pilula3_borda_direita_y438": [
      755
     ],
     "divisores_x400": [
      [
       312,
       312
      ],
      [
       573,
       573
      ],
      [
       718,
       718
      ],
      [
       863,
       863
      ],
      [
       1089,
       1089
      ]
     ]
    },
    "mesmas_linhas_em_M2": {
     "sublinhado_y110": [
      [
       830,
       969
      ]
     ],
     "pilula3_borda_direita_y438": [
      756
     ],
     "divisores_x400": [
      [
       312,
       312
      ],
      [
       574,
       574
      ],
      [
       719,
       719
      ],
      [
       864,
       864
      ],
      [
       1089,
       1089
      ]
     ]
    }
   },
   "computado": null,
   "captura_confere": false,
   "obs": "a caixa de diferença entre os estados fica dentro das duas regiões; mas, fora delas, a captura difere de M2 nas mesmas linhas que CT26 mede em T1-S02-L8, T1-S04-L5, T1-S04-L12 e T1-S05-L1 (ver medidas)",
   "conclusao": "a diferença entre os estados vazio e preenchido fica nas duas regiões (6 px em y 396, x 941 a 1059, são o topo do texto do destaque, 1 px acima da região; texto, dentro da precisão); fora delas, a captura vazia repete as diferenças de linha medidas no CT26: sublinhado x 831 a 970 (M2 830 a 969), 3ª pílula termina em x 755 (M2 756), divisores do cartão em y 573, 718 e 863 (M2 574, 719 e 864)"
  },
  {
   "linha": "T1-S11-L2",
   "esperado": "com 14,00 × 2,70, altura 0: só o painel troca o resultado pela mensagem; campos, linha e demãos mantêm o estado; nova escolha destacada",
   "medido": {
    "painel_altura_0": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
    "campos": {
     "comprimentoParedes": "14,00",
     "alturaParedes": "0",
     "larguraPorta": "0,80",
     "alturaPorta": "2,10",
     "larguraJanela": "1,20",
     "alturaJanela": "1,00"
    },
    "escolhas": [
     "Rende & Cobre Muito=false",
     "Fosco Sempre Limpo=true",
     "Toque Fosco Completo=false",
     "1=false",
     "2=true",
     "3=false"
    ],
    "diferenca_tela_preenchida_x_altura0_fora_do_painel_e_do_campo_altura": [
     0,
     null
    ],
    "depois_Rende_e_1_demao": {
     "painel": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
     "campos": {
      "comprimentoParedes": "14,00",
      "alturaParedes": "0",
      "larguraPorta": "0,80",
      "alturaPorta": "2,10",
      "larguraJanela": "1,20",
      "alturaJanela": "1,00"
     },
     "escolhas": [
      "Rende & Cobre Muito=true",
      "Fosco Sempre Limpo=false",
      "Toque Fosco Completo=false",
      "1=true",
      "2=false",
      "3=false"
     ]
    }
   },
   "computado": null,
   "captura_confere": true
  },
  {
   "linha": "T1-S12-L1",
   "esperado": "0,00 como texto de ajuda nos dois campos das paredes, vazios",
   "medido": [
    "[value=][placeholder=0,00]",
    "[value=][placeholder=0,00]"
   ],
   "computado": null,
   "captura_confere": true
  },
  {
   "linha": "T1-S12-L2",
   "esperado": "#999999, a partir de x 179 e x 484, y 671 a 682, algarismos 10 px",
   "medido": {
    "captura": [
     [
      179,
      207,
      672,
  
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (texto):** Comando e saída do teste da Fase 4 (CA25) e o resumo linha a linha · [textos/CT25.txt](textos/CT25.txt)

```
CT25 · CA25 · rodada-1 · lote L4
Repositório sd-express-calculadora-de-tinta, branch factor/sd-tc04-uc-01-202612161820, commit f1629c29d23df15816cd528c3d8bec7fdfdf9442
Aplicação: npm ci; npm run dev (Vite em http://localhost:5173). Navegador: Chromium do sistema (/usr/bin/chromium-browser, HeadlessChrome), viewport 1440 × 1160, sem fullPage.
Especificação de tela 80d34e71 (M2 tela-calculadora-vazia.png); método: mesmo método do CT26: captura a 1440 × 1160, valores computados e pixels medidos na captura e em M2 pelo mesmo script

$ CHROMIUM_PATH=/usr/bin/chromium-browser npx playwright test -g "CA25:"   (teste da Fase 4, apoio)
Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/tela.spec.ts:98:1 › CA25: no estado de abertura a tela tem os blocos, campos, rótulos, escolhas, aviso e Limpar de M2 (771ms)

  1 passed (1.8s)

Linha a linha (esperado | medido na captura | conclusão):
- T1-S11-L1 [DIFERE] esperado: diferença entre os dois estados só em x 178 a 514, y 670 a 684 e x 821 a 1304, y 397 a 896; fora disso igual a M1 e às linhas de T1-S01 a T1-S06 e T1-S08
    captura: {"diferenca_M1_M2_fora_das_regioes(px,>40)": [0, null], "caixa_diferenca_captura_vazia_x_preenchida": [178, 1303, 396, 895], "diferenca_captura_fora_das_regioes(px)": [6, [941, 1059, 396, 396]], "linhas_de_T1-S01_a_T1-S06_no_estado_vazio": {"sublinhado_y110": [[831, 970]], "pilula3_borda_direita_y438": [755], "divisores_x400": [[312, 312], [573, 573], [718, 718], [863, 863], [1089, 1089]]}, "mesmas_linhas_em_M2": {"sublinhado_y110": [[830, 969]], "pilula3_borda_direita_y438": [756], "divisores_x400": [[312, 312], [574, 574], [719, 719], [864, 864], [1089, 1089]]}}
    conclusão: a diferença entre os estados vazio e preenchido fica nas duas regiões (6 px em y 396, x 941 a 1059, são o topo do texto do destaque, 1 px acima da região; texto, dentro da precisão); fora delas, a captura vazia repete as diferenças de linha medidas no CT26: sublinhado x 831 a 970 (M2 830 a 969), 3ª pílula termina em x 755 (M2 756), divisores do cartão em y 573, 718 e 863 (M2 574, 719 e 864)
- T1-S11-L2 [confere] esperado: com 14,00 × 2,70, altura 0: só o painel troca o resultado pela mensagem; campos, linha e demãos mantêm o estado; nova escolha destacada
    captura: {"painel_altura_0": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.", "campos": {"comprimentoParedes": "14,00", "alturaParedes": "0", "larguraPorta": "0,80", "alturaPorta": "2,10", "larguraJanela": "1,20", "alturaJanela": "1,00"}, "escolhas": ["Rende & Cobre Muito=false", "Fosco Sempre Limpo=true", "Toque Fosco Completo=false", "1=false", "2=true", "3=false"], "diferenca_tela_preenchida_x_altura0_fora_do_painel_e_do_campo_altura": [0, null], "depois_Rende_e_1_demao": {"painel": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o re
- T1-S12-L1 [confere] esperado: 0,00 como texto de ajuda nos dois campos das paredes, vazios
    captura: ["[value=][placeholder=0,00]", "[value=][placeholder=0,00]"]
- T1-S12-L2 [confere] esperado: #999999, a partir de x 179 e x 484, y 671 a 682, algarismos 10 px
    captura: {"captura": [[179, 207, 672, 683], [484, 512, 672, 683]], "M2": [[179, 208, 671, 682], [484, 513, 671, 682]], "cor_texto_de_ajuda": ["rgb(153, 153, 153)", "rgb(153, 153, 153)"]}
- T1-S12-L3 [confere] esperado: 0,80 e 2,10 na porta; 1,20 e 1,00 na janela, em #000000
    captura: [["[value=0,80][placeholder=]", "rgb(0, 0, 0)"], ["[value=2,10][placeholder=]", "rgb(0, 0, 0)"], ["[value=1,20][placeholder=]", "rgb(0, 0, 0)"], ["[value=1,00][placeholder=]", "rgb(0, 0, 0)"]]
- T1-S12-L4 [confere] esperado: nenhum valor digitado; o 0,00 some ao digitar; nenhuma mensagem de erro
    captura: {"digitar_1": {"valor": "1", "placeholderShown": false, "alertas": 0, "textoCartao": "Paredes\nComprimento total das paredes\nm\nAltura das paredes\nm", "painel": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."}, "apagar": {"valor": "", "p
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT26 · CA26 · Reprovado

**Requisito:** A tela tem os mesmos blocos, campos, rótulos, escolhas, itens de resultado e botão Limpar da imagem, na mesma ordem e disposição; só os números podem diferir, porque os da imagem são ilustração e os da tela saem das regras de negócio.

- **Resultado:** Reprovado
- **História:** H21 · Como Sponsor, quero que a tela siga as duas imagens do protótipo da pasta da iniciativa (tela-calculadora-vazia.png e tela-calculadora-preenchida.png), conferida no Chromium a 1440 px de largura; os números das imagens são só ilustração do formato.
- **Resultado esperado:** A tela tem os mesmos blocos, campos, rótulos, escolhas, itens de resultado e botão Limpar da imagem tela-calculadora-preenchida.png, na mesma ordem e disposição; cada seção T1-S01 a T1-S08 é igual às suas linhas e ao Material M1 pelo valor computado (cores, tamanhos, caixas e bordas das linhas citadas); os valores mostrados são os das regras (37,80 m², 2,88 m², 34,92 m², 6,984 L, 2 galões de 3,6 L, R$ 379,80, sobram 0,216 L); só os números da imagem podem diferir, porque são ilustração.
- **Observado:** No Chromium a 1440 px com 14,00 × 2,70, Fosco Sempre Limpo e 2 demãos, a tela tem os blocos, textos, ordem e cores de M1 e os valores das regras (37,80 m², 2,88 m², 34,92 m², 6,984 L, 2 galões de 3,6 L, R$ 379,80, sobram 0,216 L); página de 1160 px, 7 botões e nenhum link; clicar no logotipo, em Fale com a gente, nos itens da navegação e em Início não muda endereço nem tela; com 1 demão, 1 galão de 3,6 L e Fosco Sempre Limpo · 1 demão. 67 das 72 linhas conferem. Diferem 5 linhas, em bordas de 1 e 2 px: T1-S02-L8 sublinhado do item ativo em x 831 a 970 (escrito 830 a 969); T1-S04-L5 3ª pílula termina em x 755 (escrito 756); T1-S04-L12 divisor abaixo das demãos em y 573 (escrito 574); T1-S05-L1 divisores em y 718 e 863 (escrito 719 e 864); T1-S07-L10 traço acima do custo em y 772 e 773 (escrito 771 e 772). Teste da Fase 4 CA26: 1 passed.
- **Defeitos:** DF1, DF2, DF3, DF4

**O que foi feito**

1. Abrir http://localhost:5173 numa janela nova do Chromium com 1440 px de largura, digitar 14,00 e 2,70 nas paredes e capturar a página inteira (1160 px de altura); abrir lado a lado a imagem .factor/iniciativas/sd-tc04-uc-01/prototipo/tela-calculadora-preenchida.png
2. T1-S01 (cabeçalho, y 0 a 63): conferir as linhas L1 a L9 (logotipo à esquerda e Fale com a gente à direita; fundo #ffffff; linha 1 px #e8e8e8 em y 63; símbolo #f66602 de 24 × 24 px em x 135 a 158, y 20 a 43; Suvinil #000000 de x 166 a 256, S com 20 px; Fale com a gente #666666, F com 9 px, x 1187 a 1303, y 26 a 38); L10: clicar no logotipo e em Fale com a gente e conferir que o endereço e a tela não mudam e que não há elemento a nem button neles
3. T1-S02 (navegação, y 64 a 111): conferir L1 a L9 (Produtos, Cores, Ideias de pintura, Calculadora de tinta em x 471, 580, 668 e 830, texto entre y 82 e 94; inativos #333333, maiúsculas de 9 px; ativo #f66602 com peso maior e sublinhado de 2 px #f66602 em y 110 a 111, x 830 a 969; linha 1 px #e8e8e8 em y 111 de x 0 a 1439); L10: clicar em cada item e conferir que nada muda e que não há a nem button
4. T1-S03 (abertura, y 112 a 311): conferir L1 a L9 (conteúdo de 1168 px, x 136 a 1304; caminho Início / Calculadora de tinta #999999, y 156 a 166; título Quanto de tinta este cômodo precisa? #000000, Q com 23 px (y 193 a 215); texto de apoio #666666 em duas linhas, a 1ª terminando em a área, (x 757), I com 11 px; cartão e painel começando em y 312); L10: clicar em Início e conferir que nada muda
5. T1-S04 (cartão, título, linha e demãos, y 312 a 574): conferir L1 a L12 (cartão x 136 a 788, y 312 a 1089, fundo #ffffff, borda 1 px #e8e8e8; título Medidas do cômodo #000000, M com 14 px; rótulo Linha de tinta #666666; três pílulas de 40 px (x 165 a 351, 362 a 547, 558 a 756; y 418 a 457) com Rende &amp; Cobre Muito, Fosco Sempre Limpo, Toque Fosco Completo; não escolhida: borda 1 px #999999 e texto #333333; escolhida (Fosco Sempre Limpo e demão 2): borda 2 px #f66602, texto #f66602 com peso maior; rótulo Demãos; pílulas 1, 2 e 3 de 56 × 40 px em x 165, 231 e 297, y 510 a 549; divisor em y 574)
6. T1-S05 (Paredes, Porta e Janela, y 575 a 989): conferir L1 a L9 (ordem Paredes, Porta, Janela; títulos #000000 de 10 px; rótulos Comprimento total das paredes / Altura das paredes, Largura da porta / Altura da porta, Largura da janela / Altura da janela em #666666 de 9 px; seis campos de 44 px, x 165 a 453 e 470 a 759, y 655 a 698, 800 a 843 e 945 a 988, borda 1 px #999999; valores como digitados (14,00 e 2,70; abertura 0,80, 2,10, 1,20 e 1,00; digitar 10 num campo vazio mostra 10) em #000000 a partir de x 178; unidade m #999999 à direita; nenhum botão ou link para outro cômodo, porta ou janela)
7. T1-S06 (LIMPAR, y 990 a 1089): conferir L1 a L5 (botão de 114 × 44 px em x 646 a 759, y 1017 a 1060, borda 1 px #f66602, fundo #ffffff, rótulo LIMPAR #f66602 de 9 px centrado; borda inferior do cartão em y 1089; contar os botões da tela: 7 (3 de linha, 3 de demãos e LIMPAR), nenhum com o texto Calcular)
8. T1-S07 (painel Resultado, y 312 a 895): conferir L1 a L13 (painel x 821 a 1303, fundo #f7f7f7, borda 1 px #e8e8e8; título Resultado #000000, R com 15 px; destaque 2 galões de 3,6 L com o número em #f66602 e peso maior, 30 px, começando em x 851; linha da seleção Fosco Sempre Limpo · 2 demãos #666666; itens Área das paredes (14,00 m × 2,70 m, 37,80 m²), Porta e janela (descontadas da área, 2,88 m²), Área a pintar (34,92 m²), Tinta necessária (10 m² por litro, por demão, 6,984 L) com linhas 1 px #e8e8e8 em y 486, 565, 636, 687 e 758; valores à direita em x 1274; traço de 2 px #000000 em y 771 e 772; Custo estimado e R$ 379,80; detalhe 2 galões de R$ 189,90. Sobram 0,216 L. em #666666; nenhuma mensagem, ícone ou botão no painel)
9. T1-S07-L14: clicar em 1 demão e ler a linha da seleção (Fosco Sempre Limpo · 1 demão), o destaque (1 galão de 3,6 L) e o detalhe (1 galão de R$ 189,90. Sobram 0,108 L.); voltar a 2 demãos e conferir 2 galões e 2 demãos como em M1
10. T1-S08 (abaixo do conteúdo, y 1090 a 1159): conferir L1 e L2 (#ffffff em toda a largura até y 1159, página com 1160 px de altura; nenhum rodapé, link ou texto abaixo do cartão e do painel)
11. Capturar o print de cada seção (T1-S01 a T1-S08) e anotar o valor computado ao lado do valor esperado de cada linha
12. Rodar o teste da Fase 4 como apoio: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA26:" (e2e/tela.spec.ts) e guardar a saída
13. Aprovado se cada seção é igual às linhas da Especificação e ao Material M1 (textos, cores, caixas, bordas e ordem; só os números do print podem diferir); reprovado se uma linha diferir, registrando o valor computado; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (print):** Tela com 14,00 × 2,70, Fosco Sempre Limpo e 2 demãos no Chromium a 1440 × 1160 · [prints/CT26.png](prints/CT26.png)

![Tela com 14,00 × 2,70, Fosco Sempre Limpo e 2 demãos no Chromium a 1440 × 1160](prints/CT26.png)

**Evidência (print):** T1-S01 (cabeçalho): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S01.png](prints/CT26-T1-S01.png)

![T1-S01 (cabeçalho): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S01.png)

**Evidência (print):** T1-S02 (navegação): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S02.png](prints/CT26-T1-S02.png)

![T1-S02 (navegação): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S02.png)

**Evidência (print):** T1-S03 (abertura da página): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S03.png](prints/CT26-T1-S03.png)

![T1-S03 (abertura da página): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S03.png)

**Evidência (print):** T1-S04 (cartão: título, linha de tinta e demãos): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S04.png](prints/CT26-T1-S04.png)

![T1-S04 (cartão: título, linha de tinta e demãos): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S04.png)

**Evidência (print):** T1-S05 (Paredes, Porta e Janela): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S05.png](prints/CT26-T1-S05.png)

![T1-S05 (Paredes, Porta e Janela): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S05.png)

**Evidência (print):** T1-S06 (LIMPAR): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S06.png](prints/CT26-T1-S06.png)

![T1-S06 (LIMPAR): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S06.png)

**Evidência (print):** T1-S07 (painel Resultado): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S07.png](prints/CT26-T1-S07.png)

![T1-S07 (painel Resultado): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S07.png)

**Evidência (print):** T1-S08 (abaixo do conteúdo): M1 (acima) e a captura (abaixo) · [prints/CT26-T1-S08.png](prints/CT26-T1-S08.png)

![T1-S08 (abaixo do conteúdo): M1 (acima) e a captura (abaixo)](prints/CT26-T1-S08.png)

**Evidência (print):** Ampliação 10× (M1 à esquerda, captura à direita): início e fim do sublinhado do item ativo, borda direita da 3ª pílula, divisor abaixo das demãos e traço acima do custo · [prints/CT26-diferencas.png](prints/CT26-diferencas.png)

![Ampliação 10× (M1 à esquerda, captura à direita): início e fim do sublinhado do item ativo, borda direita da 3ª pílula, divisor abaixo das demãos e traço acima do custo](prints/CT26-diferencas.png)

**Evidência (print):** Com 1 demão: 1 galão de 3,6 L, Fosco Sempre Limpo · 1 demão e 1 galão de R$ 189,90. Sobram 0,108 L. · [quadros/H21/CT26-q04.png](quadros/H21/CT26-q04.png)

![Com 1 demão: 1 galão de 3,6 L, Fosco Sempre Limpo · 1 demão e 1 galão de R$ 189,90. Sobram 0,108 L.](quadros/H21/CT26-q04.png)

**Evidência (texto):** Valor computado e medida em pixels das 72 linhas T1-S01 a T1-S08, na captura e em M1 · [textos/CT26-estilo.json](textos/CT26-estilo.json)

```
{
 "caso": "CT26",
 "especificacao_tela": "f7b18db7-7eda-4972-b854-6b407b0d48f1",
 "material": "M1 tela-calculadora-preenchida.png",
 "captura": "prints/CT26.png",
 "linhas": [
  {
   "linha": "T1-S01-L1",
   "esperado": "logotipo à esquerda e Fale com a gente à direita, faixa y 0 a 62",
   "medida_esperada": null,
   "medido_material_M1": [
    [
     135,
     256,
     20,
     43
    ],
    [
     1188,
     1302,
     26,
     38
    ]
   ],
   "medido_captura": [
    [
     135,
     256,
     20,
     43
    ],
    [
     1188,
     1302,
     27,
     39
    ]
   ],
   "computado": {
    "cabecalho": {
     "rect": [
      0,
      0,
      1440,
      64
     ],
     "backgroundColor": "rgb(255, 255, 255)",
     "borderBottomWidth": "1px",
     "borderBottomColor": "rgb(232, 232, 232)"
    },
    "logo": [
     135,
     17,
     256.2,
     46
    ],
    "contato": [
     1186.3,
     23.5,
     1304,
     39.5
    ]
   },
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L2",
   "esperado": "#ffffff (pixel x 5, y 5)",
   "medida_esperada": "#ffffff",
   "medido_material_M1": "#ffffff",
   "medido_captura": "#ffffff",
   "computado": {
    "backgroundColor": "rgb(255, 255, 255)"
   },
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L3",
   "esperado": "1 px #e8e8e8 em y 63, x 0 a 1439",
   "medida_esperada": [
    [
     [
      63,
      63
     ]
    ],
    [
     [
      0,
      1439
     ]
    ]
   ],
   "medido_material_M1": [
    [
     [
      63,
      63
     ]
    ],
    [
     [
      0,
      1439
     ]
    ]
   ],
   "medido_captura": [
    [
     [
      63,
      63
     ]
    ],
    [
     [
      0,
      1439
     ]
    ]
   ],
   "computado": {
    "borderBottomWidth": "1px",
    "borderBottomColor": "rgb(232, 232, 232)"
   },
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L4",
   "esperado": "quadrado #f66602 24 × 24, x 135 a 158, y 20 a 43, cantos arredondados",
   "medida_esperada": [
    135,
    158,
    20,
    43
   ],
   "medido_material_M1": [
    135,
    158,
    20,
    43
   ],
   "medido_captura": [
    135,
    158,
    20,
    43
   ],
   "computado": {
    "rect": [
     134.8,
     19.3,
     159.2,
     43.7
    ],
    "backgroundColor": "rgb(246, 102, 2)",
    "borderTopLeftRadius": "4px"
   },
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L5",
   "esperado": "Suvinil",
   "medida_esperada": null,
   "medido_material_M1": null,
   "medido_captura": null,
   "computado": "Suvinil",
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L6",
   "esperado": "#000000, x 166 a 256, S com 20 px (y 22 a 41), texto mais pesado do cabeçalho e navegação",
   "medida_esperada": null,
   "medido_material_M1": [
    [
     166,
     256,
     20,
     40
    ],
    [
     166,
     180,
     22,
     40
    ]
   ],
   "medido_captura": [
    [
     167,
     256,
     20,
     40
    ],
    [
     167,
     180,
     22,
     40
    ]
   ],
   "computado": {
    "color": "rgb(0, 0, 0)",
    "fontWeight": "700",
    "fontSize": "29px",
    "fontFamily": "\"Work Sans\", system-ui, sans-serif"
   },
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L7",
   "esperado": "Fale com a gente",
   "medida_esperada": null,
   "medido_material_M1": null,
   "medido_captura": null,
   "computado": "Fale com a gente",
   "material_confere": true,
   "captura_confere": true,
   "conclusao": "confere com o escrito"
  },
  {
   "linha": "T1-S01-L8",
   "esperado": "#666666, F com 9 px (y 27 a 35)",
   "medida_esperada": [
    1187,
    1192,
    27,
    3
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

**Evidência (texto):** Comando e saída do teste da Fase 4 (CA26) e o resumo linha a linha · [textos/CT26.txt](textos/CT26.txt)

```
CT26 · CA26 · rodada-1 · lote L4
Repositório sd-express-calculadora-de-tinta, branch factor/sd-tc04-uc-01-202612161820, commit f1629c29d23df15816cd528c3d8bec7fdfdf9442
Aplicação: npm ci; npm run dev (Vite em http://localhost:5173). Navegador: Chromium do sistema (/usr/bin/chromium-browser, HeadlessChrome), viewport 1440 × 1160, sem fullPage.
Especificação de tela f7b18db7 (M1 tela-calculadora-preenchida.png); método: Chromium do sistema (HeadlessChrome) a 1440 × 1160, deviceScaleFactor 1, sem fullPage; valores computados por getComputedStyle e getBoundingClientRect; pixels medidos na captura e no Material pelo mesmo script (px.py). Bordas e linhas de 1 ou 2 px (sem suavização) comparadas exatamente; caixas de texto comparadas com o Material pelo mesmo método, com até 1 px de diferença por suavização do glifo.

$ CHROMIUM_PATH=/usr/bin/chromium-browser npx playwright test -g "CA26:"   (teste da Fase 4, apoio)
Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/tela.spec.ts:116:1 › CA26: com 14,00 × 2,70 a tela tem os blocos, campos, rótulos, escolhas, itens de resultado e Limpar de M1 (671ms)

  1 passed (1.3s)

Linha a linha (esperado | medido na captura | conclusão):
- T1-S01-L1 [confere] esperado: logotipo à esquerda e Fale com a gente à direita, faixa y 0 a 62
    captura: [[135, 256, 20, 43], [1188, 1302, 27, 39]]
    M1: [[135, 256, 20, 43], [1188, 1302, 26, 38]]
    computado: {"cabecalho": {"rect": [0, 0, 1440, 64], "backgroundColor": "rgb(255, 255, 255)", "borderBottomWidth": "1px", "borderBottomColor": "rgb(232, 232, 232)"}, "logo": [135, 17, 256.2, 46], "contato": [1186.3, 23.5, 1304, 39.5]}
    conclusão: confere com o escrito
- T1-S01-L2 [confere] esperado: #ffffff (pixel x 5, y 5)
    captura: "#ffffff"
    M1: "#ffffff"
    computado: {"backgroundColor": "rgb(255, 255, 255)"}
    conclusão: confere com o escrito
- T1-S01-L3 [confere] esperado: 1 px #e8e8e8 em y 63, x 0 a 1439
    captura: [[[63, 63]], [[0, 1439]]]
    M1: [[[63, 63]], [[0, 1439]]]
    computado: {"borderBottomWidth": "1px", "borderBottomColor": "rgb(232, 232, 232)"}
    conclusão: confere com o escrito
- T1-S01-L4 [confere] esperado: quadrado #f66602 24 × 24, x 135 a 158, y 20 a 43, cantos arredondados
    captura: [135, 158, 20, 43]
    M1: [135, 158, 20, 43]
    computado: {"rect": [134.8, 19.3, 159.2, 43.7], "backgroundColor": "rgb(246, 102, 2)", "borderTopLeftRadius": "4px"}
    conclusão: confere com o escrito
- T1-S01-L5 [confere] esperado: Suvinil
    captura: null
    computado: "Suvinil"
    conclusão: confere com o escrito
- T1-S01-L6 [confere] esperado: #000000, x 166 a 256, S com 20 px (y 22 a 41), texto mais pesado do cabeçalho e navegação
    captura: [[167, 256, 20, 40], [167, 180, 22, 40]]
    M1: [[166, 256, 20, 40], [166, 180, 22, 40]]
    computado: {"color": "rgb(0, 0, 0)", "fontWeight": "700", "fontSize": "29px", "fontFamily": "\"Work Sans\", system-ui, sans-serif"}
    conclusão: confere com o escrito
- T1-S01-L7 [confere] esperado: Fale com a gente
    captura: null
    computado: "Fale com a gente"
    conclusão: confere com o escrito
- T1-S01-L8 [confere] esperado: #666666, F com 9 px (y 27 a 35)
    captura: [1188, 1192, 28, 36]
    M1: [1188, 1192, 27, 35]
    computado: {"color": "rgb(102, 102, 102)", "fontSize": "14px", "fontWeight": "400"}
    conclusão: confere com o escrito
- T1-S01-L9 [confere] esperado: x 1187 a 1303, y 26 a 38
    captura: [1188, 1302, 27, 39]
    M1: [1188, 1302, 26, 38]
    conclusão: confere com o escrito
- T1-S01-L10 [confere] esperado: nenhum link, botão nem ação; clicar não muda a página
    captura: null
    computado: [{"nome": "logotipo", "tag": "div", "temA": false, "temButton": false, "onclick": false, "role": null, "urlAntes": "http://localhost:5173/", "urlDepois": "http://localhost:5173/", "paginas": 0, "telaIgual": true}, {"nome": "Fale com a gente", "tag": "span", "temA": false, "temButton": false, "onclick": false, "role": null, "urlAntes": "http://localhost:5173/", "urlDepois
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

## Jornadas por história

### H7 · Como consumidor que vai pintar um cômodo, quero informar o comprimento total e a altura das paredes e a largura e a altura da porta e da janela, para que a conta desconte a porta e a janela. Uma porta e uma janela sempre; para não descontar, zero a medida.

Casos da jornada: CT1, CT2

![Jornada H7](gifs/H7.gif)

### H8 · Como consumidor, quero que os campos de medida só aceitem dígitos e uma vírgula decimal, de 0 a 99,99 com até 2 casas, para não digitar medida inválida.

Casos da jornada: CT3, CT4, CT5

![Jornada H8](gifs/H8.gif)

### H9 · Como consumidor, quero escolher uma entre as três linhas de tinta do catálogo fixo no código (rendimento e preço do galão de cada uma), para que a conta use o rendimento e o preço da linha escolhida.

Casos da jornada: CT6, CT7

![Jornada H9](gifs/H9.gif)

### H12 · Como consumidor, quero ver a área das paredes, a área da porta e janela e a área a pintar, para conferir o desconto da porta e da janela.

Casos da jornada: CT10

![Jornada H12](gifs/H12.gif)

### H14 · Como consumidor, quero ver quantos galões de 3,6 L comprar, arredondados para cima para nunca faltar tinta, o custo e a sobra, para comprar a quantidade certa de primeira.

Casos da jornada: CT12, CT13

![Jornada H14](gifs/H14.gif)

### H15 · Como consumidor, quero que o resultado se atualize sozinho quando mudo qualquer campo ou escolha, sem botão de calcular, para comparar linhas e demãos na hora.

Casos da jornada: CT14, CT15

![Jornada H15](gifs/H15.gif)

### H17 · Como consumidor, quero que, sem o comprimento ou a altura das paredes (vazio ou zero), a tela não mostre resultado e me peça para informar as paredes.

Casos da jornada: CT17, CT18

![Jornada H17](gifs/H17.gif)

### H18 · Como consumidor, quero que, quando a porta e a janela somam área igual ou maior que a das paredes, a tela não mostre resultado e me peça para revisar as medidas.

Casos da jornada: CT19, CT20

![Jornada H18](gifs/H18.gif)

### H19 · Como consumidor, quero um botão Limpar que volte a tela ao estado de abertura, para recomeçar a conta de outro cômodo.

Casos da jornada: CT21

![Jornada H19](gifs/H19.gif)

### H20 · Como consumidor, quero usar a calculadora sem login e sem informar dado pessoal, e que nada do que informei fique guardado depois de fechar ou recarregar a página.

Casos da jornada: CT22, CT23, CT24

![Jornada H20](gifs/H20.gif)

### H21 · Como Sponsor, quero que a tela siga as duas imagens do protótipo da pasta da iniciativa (tela-calculadora-vazia.png e tela-calculadora-preenchida.png), conferida no Chromium a 1440 px de largura; os números das imagens são só ilustração do formato.

Casos da jornada: CT25, CT26

![Jornada H21](gifs/H21.gif)

## Requisitos não funcionais

### CT27 · RNF1 · Aprovado

**Requisito:** Menos de 1 segundo entre a mudança de um único campo ou escolha (medida, linha ou demãos) e o resultado novo, ou o aviso, aparecer na tela; medido no Chromium, em janela de 1440 px de largura.

- **Resultado:** Aprovado
- **Resultado esperado:** Menos de 1 segundo entre a mudança de um único campo ou escolha (medida, linha ou demãos) e o resultado novo, ou o aviso, aparecer na tela; as quatro medições abaixo de 1000 ms no Chromium a 1440 px.
- **Observado:** Com 14,00 × 2,70, porta e janela de abertura: medição 1 (clicar em Toque Fosco Completo) 60,5 ms até 7,760 L; medição 2 (de volta a Fosco Sempre Limpo, clicar em 3 demãos) 32,6 ms até 10,476 L; medição 3 (altura de 2,70 para 2,50) 22,3 ms até 35,00 m² e 6,424 L; medição 4 (altura para 0) 11,5 ms até a mensagem pedindo as paredes. As quatro abaixo de 1000 ms, com os valores novos na tela. Teste da Fase 4 CA14 passou.

**O que foi feito**

1. Abrir http://localhost:5173 no Chromium a 1440 px (script de navegador, por exemplo Playwright) e preencher 14,00 e 2,70
2. Medição 1: marcar performance.now(), clicar em Toque Fosco Completo (uma única mudança) e anotar o tempo até o painel mostrar 7,760 L
3. Medição 2: voltar a Fosco Sempre Limpo, marcar o instante, mudar só para 3 demãos e anotar o tempo até mostrar o valor novo (10,476 L)
4. Medição 3: mudar só a altura das paredes de 2,70 para 2,50 e anotar o tempo até o valor novo aparecer
5. Medição 4: mudar só a altura das paredes para 0 e anotar o tempo até o aviso (mensagem pedindo as paredes) aparecer no lugar do resultado
6. Guardar em texto cada tempo medido em milissegundos, a mudança feita e o valor que apareceu; rodar também o teste da Fase 4 CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e -- -g "CA14:" e guardar a saída
7. Aprovado se cada medição fica abaixo de 1000 ms com o valor correto; reprovado se alguma chegar a 1000 ms ou o valor for outro; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (texto):** As quatro medições (mudança, tempo em ms e painel depois), o painel antes da medição 3 e o comando e trecho da saída da Fase 4 (CA14) · [textos/CT27.txt](textos/CT27.txt)

```
Medição do RNF1 no Chromium (HeadlessChrome) a 1440x720, script playwright-core em http://localhost:5173, performance.now() antes da mudança e depois de o painel mostrar o valor novo (waitForFunction com polling por quadro).

$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA14:):
  ✓  18 [chromium] › e2e/resultado.spec.ts:89:1 › CA14: escolher Toque Fosco Completo mostra em menos de 1 s 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L (883ms)
  28 passed (14.4s)

Medições de tempo no navegador (performance.now, da mudança até o painel mostrar o valor novo ou o aviso):
[
 {
  "medicao": "1: clicar em Toque Fosco Completo até o painel mostrar 7,760 L",
  "ms": 60.5,
  "painel_depois": "Resultado\n\n3 galões de 3,6 L\n\nToque Fosco Completo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n9 m² por litro, por demão\n7,760 L\nCusto estimado\nR$ 659,70\n\n3 galões de R$ 219,90. Sobram 3,040 L."
 },
 {
  "medicao": "2: (de volta a Fosco Sempre Limpo) clicar em 3 demãos até o painel mostrar 10,476 L",
  "ms": 32.6,
  "painel_depois": "Resultado\n\n3 galões de 3,6 L\n\nFosco Sempre Limpo · 3 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n10,476 L\nCusto estimado\nR$ 569,70\n\n3 galões de R$ 189,90. Sobram 0,324 L."
 },
 {
  "medicao": "3: mudar só a Altura das paredes de 2,70 para 2,50 até o valor novo aparecer",
  "ms": 22.3,
  "painel_depois": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,50 m\n35,00 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n32,12 m²\nTinta necessária\n10 m² por litro, por demão\n6,424 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,776 L."
 },
 {
  "medicao": "4: mudar só a Altura das paredes para 0 até o aviso aparecer",
  "ms": 11.5,
  "painel_depois": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado."
 }
]

Leituras por script no navegador:
{
 "painel_antes_medicao_3": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L."
}

Passos no navegador (Chromium 1440x720, 2026-12-16T22:37:39Z):
[
 {
  "acao": "abrir e preencher 14,00 e 2,70 (Fosco Sempre Limpo, 2 demãos)",
  "quadro": null,
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\n2 galões de 3,6 L\n\nFosco Sempre Limpo · 2 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n10 m² por litro, por demão\n6,984 L\nCusto estimado\nR$ 379,80\n\n2 galões de R$ 189,90. Sobram 0,216 L.",
   "valores_resultado_presentes": true,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT28 · RNF2 · Aprovado

**Requisito:** Zero telas ou campos de login; zero campos que pedem dado pessoal; zero valores informados que reaparecem depois de recarregar a página ou de fechá-la e abri-la de novo (a tela volta ao estado de abertura).

- **Resultado:** Aprovado
- **Resultado esperado:** Zero telas ou campos de login; zero campos que pedem dado pessoal; zero valores informados que reaparecem depois de recarregar a página ou de fechá-la e abri-la de novo (a tela volta ao estado de abertura: paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo, 2 demãos).
- **Observado:** A tela tem só seis campos de texto (Comprimento total e Altura das paredes, Largura e Altura da porta, Largura e Altura da janela, autocomplete off) e os botões Rende &amp; Cobre Muito, Fosco Sempre Limpo, Toque Fosco Completo, 1, 2, 3 e LIMPAR: zero campos ou telas de login, zero campos de senha, e-mail, telefone ou dado pessoal. Preenchido 14,00 × 2,70, Toque Fosco Completo e 3 demãos (4 galões): depois de recarregar e depois de fechar a aba e abrir uma nova, a tela volta a paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos, painel com o pedido das paredes; localStorage e sessionStorage com 0 itens e nenhum cookie.

**O que foi feito**

1. Percorrer a tela inteira e listar os campos e botões; anotar em texto se algum pede login, conta, senha ou dado pessoal
2. Preencher o exemplo conferido com outra linha e outras demãos: 14,00 e 2,70 nas paredes, Toque Fosco Completo e 3 demãos (resultado 11,640 L, 4 galões, R$ 879,60)
3. Recarregar a página e anotar o valor de cada um dos seis campos, a linha, as demãos e o painel Resultado
4. Preencher de novo os mesmos valores, fechar a aba, abrir http://localhost:5173 numa aba nova e anotar de novo os seis campos, a linha, as demãos e o painel Resultado
5. Guardar a lista de campos e as leituras depois de recarregar e depois de reabrir, em texto
6. Aprovado se o esperado aparece; reprovado se houver campo de login ou de dado pessoal ou algum valor informado reaparecer; bloqueado se a página não abre ou o Chromium não inicia

**Evidência (texto):** Lista dos campos e botões da tela e as leituras depois de recarregar e depois de reabrir, com o trecho da saída da Fase 4 (CA22, CA23, CA24) · [textos/CT28.txt](textos/CT28.txt)

```
$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA22:, CA23:, CA24:):
  ✓   8 [chromium] › e2e/nada-guardado.spec.ts:28:1 › CA22: recarregar a página volta à abertura, sem nenhum valor informado antes (1.2s)
  ✓  10 [chromium] › e2e/nada-guardado.spec.ts:48:1 › CA24: o exemplo conferido mostra o resultado sem pedir login, conta, senha ou dado pessoal (810ms)
  ✓   9 [chromium] › e2e/nada-guardado.spec.ts:36:1 › CA23: fechar a aba e abrir a página de novo volta à abertura (1.6s)
  28 passed (14.4s)

Passos no navegador (Chromium 1440x720, 2026-12-16T22:37:41Z):
[
 {
  "acao": "abrir http://localhost:5173 (1440x720) e listar campos e botões",
  "quadro": null,
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "",
    "Altura das paredes": "",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Fosco Sempre Limpo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "2"
   ],
   "painel_resultado": "Resultado\n\nInforme o comprimento total e a altura das paredes para ver o resultado.",
   "valores_resultado_presentes": false,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da janela",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da janela",
     "autocomplete": "off"
    }
   ],
   "campos_senha_email": 0,
   "textos_login": [],
   "localStorage_itens": 0,
   "sessionStorage_itens": 0,
   "cookies": ""
  }
 },
 {
  "acao": "preencher 14,00 e 2,70, Toque Fosco Completo e 3 demãos",
  "quadro": null,
  "estado": {
   "url": "http://localhost:5173/",
   "campos": {
    "Comprimento total das paredes": "14,00",
    "Altura das paredes": "2,70",
    "Largura da porta": "0,80",
    "Altura da porta": "2,10",
    "Largura da janela": "1,20",
    "Altura da janela": "1,00"
   },
   "linhas_oferecidas": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo"
   ],
   "linha_marcada": [
    "Toque Fosco Completo"
   ],
   "demaos_oferecidas": [
    "1",
    "2",
    "3"
   ],
   "demaos_marcadas": [
    "3"
   ],
   "painel_resultado": "Resultado\n\n4 galões de 3,6 L\n\nToque Fosco Completo · 3 demãos\n\nÁrea das paredes\n14,00 m × 2,70 m\n37,80 m²\nPorta e janela\ndescontadas da área\n2,88 m²\nÁrea a pintar\n34,92 m²\nTinta necessária\n9 m² por litro, por demão\n11,640 L\nCusto estimado\nR$ 879,60\n\n4 galões de R$ 219,90. Sobram 2,760 L.",
   "valores_resultado_presentes": true,
   "botoes_na_tela": [
    "Rende & Cobre Muito",
    "Fosco Sempre Limpo",
    "Toque Fosco Completo",
    "1",
    "2",
    "3",
    "LIMPAR"
   ],
   "entradas_na_tela": [
    {
     "tipo": "text",
     "rotulo": "Comprimento total das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura das paredes",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Largura da porta",
     "autocomplete": "off"
    },
    {
     "tipo": "text",
     "rotulo": "Altura da porta",
     "autocomplete": "off"
    },
    {
   
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

### CT29 · RNF3 · Aprovado

**Requisito:** A tela funciona e segue as duas imagens do protótipo no Chromium com a janela em 1440 px de largura; nenhum outro navegador nem largura é exigido.

- **Resultado:** Aprovado
- **Resultado esperado:** A tela funciona e segue as duas imagens do protótipo no Chromium com a janela em 1440 px de largura; nenhum outro navegador nem largura é exigido; a suíte de aceite roda sem falha nesse navegador e largura.
- **Observado:** navigator.userAgent HeadlessChrome/136.0.0.0 (Chromium do sistema) e window.innerWidth 1440. A suíte de aceite (playwright.config só com o projeto Chromium, viewport 1440) roda com 28 passed e 0 failed, CA1 a CA26. As capturas da página inteira a 1440 px, vazia e com 14,00 × 2,70, têm os mesmos blocos, campos, escolhas, painel Resultado e LIMPAR das imagens tela-calculadora-vazia.png e tela-calculadora-preenchida.png, na mesma ordem e posição; a conferência linha a linha pelo valor computado fica para CT25 e CT26 (lote L4), ainda não executados.

**O que foi feito**

1. Abrir a tela no Chromium e ler, por script, navigator.userAgent (deve conter Chrome ou Chromium) e window.innerWidth com a janela em 1440 px
2. Rodar os critérios de aceitação nesse navegador e nessa largura: CHROMIUM\_PATH=/usr/bin/chromium-browser npm run test:e2e e guardar a saída (config só com o projeto Chromium e viewport 1440 px)
3. Conferir que a tela do estado vazio e a do estado preenchido seguem as imagens tela-calculadora-vazia.png e tela-calculadora-preenchida.png (1440 px), pelas conferências dos casos CT25 e CT26, e citar o resultado deles
4. Guardar em texto o userAgent, a largura lida e o resumo da suíte (quantos passaram e quantos falharam)
5. Aprovado se a tela funciona e segue as duas imagens no Chromium a 1440 px; reprovado se algum critério falhar nesse navegador e largura; bloqueado se o Chromium não inicia

**Evidência (print):** Lado a lado, a imagem tela-calculadora-vazia.png (esquerda) e a página inteira capturada no Chromium a 1440 px no estado vazio (direita) · [prints/CT29-comparacao-vazia.png](prints/CT29-comparacao-vazia.png)

![Lado a lado, a imagem tela-calculadora-vazia.png (esquerda) e a página inteira capturada no Chromium a 1440 px no estado vazio (direita)](prints/CT29-comparacao-vazia.png)

**Evidência (print):** Lado a lado, a imagem tela-calculadora-preenchida.png (esquerda) e a página inteira capturada no Chromium a 1440 px com 14,00 × 2,70 (direita) · [prints/CT29-comparacao-preenchida.png](prints/CT29-comparacao-preenchida.png)

![Lado a lado, a imagem tela-calculadora-preenchida.png (esquerda) e a página inteira capturada no Chromium a 1440 px com 14,00 × 2,70 (direita)](prints/CT29-comparacao-preenchida.png)

**Evidência (texto):** userAgent e largura lidos por script, o resumo da suíte de aceite no Chromium a 1440 px (saída da Fase 4) e os estados da tela · [textos/CT29.txt](textos/CT29.txt)

```
Comparação das capturas de página inteira (1440 x 1160) com as imagens do protótipo (1440 x 1160), ffmpeg psnr:
- estado vazio: PSNR médio 29,99 dB
- estado preenchido (14,00 × 2,70): PSNR médio 24,46 dB
A conferência linha a linha pelo valor computado é a dos casos CT25 e CT26 (lote L4), ainda sem Execução nesta rodada.

$ CHROMIUM_PATH=/usr/bin/chromium-browser npm run test:e2e
commit: f1629c29d23df15816cd528c3d8bec7fdfdf9442
saída completa: saidas/sd-express-calculadora-de-tinta-1.txt

Trecho literal da saída da Fase 4 (CA1:, CA2:, CA3:, CA4:, CA5:, CA6:, CA7:, CA8:, CA9:, CA10:, CA11:, CA12:, CA13:, CA14:, CA15:, CA16:, CA17:, CA18:, CA19:, CA20:, CA21:, CA22:, CA23:, CA24:, CA25:, CA26:):
  ✓   2 [chromium] › e2e/medidas-e-escolhas.spec.ts:14:1 › CA3: digitar 9, 9, vírgula, 9 e 9 deixa 99,99 no campo (1.1s)
  ✓   1 [chromium] › e2e/medidas-e-escolhas.spec.ts:22:1 › CA4: 1, 2, vírgula, 5, a, vírgula, 3 e 4 deixa 12,53 no campo (1.1s)
  ✓   3 [chromium] › e2e/medidas-e-escolhas.spec.ts:31:1 › CA5: 1, 0 e 0 na altura das paredes deixa 10 no campo (626ms)
  ✓   4 [chromium] › e2e/medidas-e-escolhas.spec.ts:41:1 › CA6: a linha oferece exatamente três opções e Rende & Cobre Muito fica escolhida (704ms)
  ✓   5 [chromium] › e2e/medidas-e-escolhas.spec.ts:57:1 › CA8: as demãos oferecem só 1, 2 e 3; 1 fica escolhida e 2 deixa de estar (709ms)
  ✓   6 [chromium] › e2e/medidas-e-escolhas.spec.ts:69:1 › CA9: ao abrir, paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos (630ms)
  ✓   7 [chromium] › e2e/medidas-e-escolhas.spec.ts:77:1 › CA21: Limpar volta a Fosco Sempre Limpo, 2 demãos, paredes vazias, porta 0,80 × 2,10 e janela 1,20 × 1,00 (1.2s)
  ✓   8 [chromium] › e2e/nada-guardado.spec.ts:28:1 › CA22: recarregar a página volta à abertura, sem nenhum valor informado antes (1.2s)
  ✓  10 [chromium] › e2e/nada-guardado.spec.ts:48:1 › CA24: o exemplo conferido mostra o resultado sem pedir login, conta, senha ou dado pessoal (810ms)
  ✓   9 [chromium] › e2e/nada-guardado.spec.ts:36:1 › CA23: fechar a aba e abrir a página de novo volta à abertura (1.6s)
  ✓  11 [chromium] › e2e/resultado.spec.ts:28:1 › CA1: 14,00 e 2,70 nas paredes mostram área a pintar de 34,92 m², com porta e janela descontadas (771ms)
  ✓  12 [chromium] › e2e/resultado.spec.ts:38:1 › CA2: largura da porta 0 passa porta e janela a 1,20 m² e área a pintar a 36,60 m² (866ms)
  ✓  13 [chromium] › e2e/resultado.spec.ts:46:1 › CA7: Rende & Cobre Muito mostra 5,820 L, 2 galões, R$ 319,80 e sobra de 1,380 L (821ms)
  ✓  14 [chromium] › e2e/resultado.spec.ts:57:1 › CA10: paredes 14,00 × 2,70 mostram 37,80 m², 2,88 m² e 34,92 m² (720ms)
  ✓  15 [chromium] › e2e/resultado.spec.ts:65:1 › CA11: Fosco Sempre Limpo e 2 demãos mostram tinta necessária de 6,984 L (874ms)
  ✓  16 [chromium] › e2e/resultado.spec.ts:71:1 › CA12: mostra 2 galões de 3,6 L, custo de R$ 379,80 e sobra de 0,216 L (808ms)
  ✓  17 [chromium] › e2e/resultado.spec.ts:78:1 › CA13: 97,30 × 0,37 com 1 demão mostra 2 galões e R$ 379,80, não 1 galão (919ms)
  ✓  18 [chromium] › e2e/resultado.spec.ts:89:1 › CA14: escolher Toque Fosco Completo mostra em menos de 1 s 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L (883ms)
  ✓  19 [chromium] › e2e/resultado.spec.ts:105:1 › CA15: escolher 3 demãos mostra em menos de 1 s 11,640 L, 4 galões, R$ 879,60 e sobra de 2,760 L (878ms)
  ✓  20 [chromium] › e2e/resultado.spec.ts:121:1 › CA16: números em formato brasileiro (37,80 m², 2,88 m², 34,92 m², 6,984 L, 0,216 L, R$ 379,80) (793ms)
  ✓  21 [chromium] › e2e/resultado.spec.ts:131:1 › CA17: ao abrir, com paredes vazias, nenhum valor aparece e a tela pede as paredes (522ms)
  ✓  23 [chromium] › e2e/resultado.spec.ts:147:1 › CA19: paredes 1,00 × 1,00 com porta e janela de abertura mostram o aviso de porta e janela (910ms)
  ✓  22 [chromium] › e2e/resultado.spec.ts:138:1 › CA18: altura das paredes 0 some com os valores e mostra o pedido das paredes (1.1s)
  ✓  24 [chromium] › e2e/resultado.spec.ts:15
```

_Mostrados os primeiros 4000 caracteres; o conteúdo completo está no arquivo._

## Defeitos

- **DF1** · severidade Alta · Aberto · caso CT26: O sublinhado #f66602 do item ativo vai de x 831 a x 970 nas linhas y 110 e 111; a Especificação (T1-S02-L8) e M1 têm de x 830 a x 969. O mesmo aparece no estado vazio (CT25, T1-S11-L1).
- **DF2** · severidade Alta · Aberto · caso CT26: A borda direita da 3ª pílula (Toque Fosco Completo) está em x 755 na linha y 438; a Especificação (T1-S04-L5) e M1 têm x 756. As bordas das duas primeiras pílulas (165 a 351 e 362 a 547) e o início da 3ª (558) batem. O mesmo aparece no estado vazio (CT25).
- **DF3** · severidade Alta · Aberto · caso CT26: Os três divisores #e8e8e8 do cartão estão em y 573, y 718 e y 863 (de x 165 a 759); a Especificação (T1-S04-L12: y 574; T1-S05-L1: y 719 e y 864) e M1 têm y 574, 719 e 864. As bordas do cartão (y 312 e 1089) e dos campos batem. O mesmo aparece no estado vazio (CT25).
- **DF4** · severidade Alta · Aberto · caso CT26: O traço preto de 2 px acima de Custo estimado está em y 772 e 773 (coluna x 1000: #f7f7f7 em 771, #000000 em 772 e 773); a Especificação (T1-S07-L10) e M1 têm y 771 e 772. A largura, de x 850 a 1274, bate.

## Aceite do PM

Aguardando a decisão do PM.

---

_Gerado por gera\_evidencias.py 1.2.0 a partir de resultados.json (resultados-verificacao@1). Não editar à mão: corrija o resultados.json e gere de novo._
