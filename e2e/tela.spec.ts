import { type Page, expect, test } from '@playwright/test';
import { MSG_PAREDES, abrir, paredes } from './apoio';

// Conferência da tela contra M1 (tela-calculadora-preenchida.png) e M2 (tela-calculadora-vazia.png),
// no Chromium a 1440 px (RNF3). As caixas vêm da Especificação de interface (T1-S01 a T1-S13).

type Caixa = { x: number; y: number; w: number; h: number };

async function caixa(page: Page, seletor: string, indice = 0): Promise<Caixa> {
  const b = await page.locator(seletor).nth(indice).boundingBox();
  if (!b) throw new Error(`sem caixa: ${seletor}`);
  return { x: b.x, y: b.y, w: b.width, h: b.height };
}

function perto(real: Caixa, esperado: Partial<Caixa>, tolerancia = 2) {
  for (const [k, v] of Object.entries(esperado) as [keyof Caixa, number][]) {
    expect(Math.abs(real[k] - v), `${k}: ${real[k]} ≈ ${v}`).toBeLessThanOrEqual(tolerancia);
  }
}

async function estilo(page: Page, seletor: string, prop: string) {
  return page.locator(seletor).first().evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop);
}

async function abrirEm1440(page: Page) {
  await page.setViewportSize({ width: 1440, height: 1160 });
  await abrir(page);
  await page.evaluate(() => document.fonts.ready);
}

/** Blocos comuns a M1 e M2 (T1-S01 a T1-S06, T1-S08 e T1-S11). */
async function conferirBlocosComuns(page: Page) {
  // T1-S01: cabeçalho
  perto(await caixa(page, '.cabecalho'), { x: 0, y: 0, w: 1440, h: 64 });
  perto(await caixa(page, '.logo__simbolo'), { x: 135, y: 20, w: 24, h: 24 });
  await expect(page.locator('.logo__nome')).toHaveText('Suvinil');
  await expect(page.locator('.cabecalho__contato')).toHaveText('Fale com a gente');
  expect(await estilo(page, '.cabecalho__contato', 'color')).toBe('rgb(102, 102, 102)');
  expect(await estilo(page, '.logo__simbolo', 'background-color')).toBe('rgb(246, 102, 2)');
  // T1-S02: navegação
  await expect(page.locator('.navegacao__item')).toHaveText([
    'Produtos',
    'Cores',
    'Ideias de pintura',
    'Calculadora de tinta',
  ]);
  perto(await caixa(page, '.navegacao__item', 0), { x: 471 }, 3);
  perto(await caixa(page, '.navegacao__item--ativo'), { x: 830 }, 3);
  expect(await estilo(page, '.navegacao__item', 'color')).toBe('rgb(51, 51, 51)');
  expect(await estilo(page, '.navegacao__item--ativo', 'color')).toBe('rgb(246, 102, 2)');
  expect(Number(await estilo(page, '.navegacao__item--ativo', 'font-weight'))).toBeGreaterThan(
    Number(await estilo(page, '.navegacao__item', 'font-weight')),
  );
  // T1-S03: abertura da página
  await expect(page.locator('.abertura__caminho')).toHaveText('Início / Calculadora de tinta');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Quanto de tinta este cômodo precisa?');
  await expect(page.locator('.abertura__apoio')).toHaveText(
    'Informe as paredes, a porta e a janela do cômodo. A calculadora mostra a área, os litros, os galões e o custo.',
  );
  perto(await caixa(page, '.abertura__apoio'), { y: 232, h: 48 });
  // T1-S04: cartão, linha e demãos
  perto(await caixa(page, '.cartao'), { x: 136, y: 312, w: 653, h: 777 });
  await expect(page.locator('.cartao__titulo')).toHaveText('Medidas do cômodo');
  perto(await caixa(page, '.pilula', 0), { x: 165, y: 418, h: 40 });
  perto(await caixa(page, '.pilula', 2), { x: 558 }, 3);
  perto(await caixa(page, '.pilula--demao', 0), { x: 165, y: 510, w: 56, h: 40 });
  perto(await caixa(page, '.pilula--demao', 2), { x: 297, w: 56 });
  expect(await estilo(page, '.pilula--escolhida', 'border-top-width')).toBe('2px');
  expect(await estilo(page, '.pilula--escolhida', 'border-top-color')).toBe('rgb(246, 102, 2)');
  expect(await estilo(page, '.pilula:not(.pilula--escolhida)', 'border-top-color')).toBe('rgb(153, 153, 153)');
  // T1-S05: grupos e campos
  await expect(page.locator('.grupo__titulo')).toHaveText(['Paredes', 'Porta', 'Janela']);
  await expect(page.locator('.campo__rotulo')).toHaveText([
    'Comprimento total das paredes',
    'Altura das paredes',
    'Largura da porta',
    'Altura da porta',
    'Largura da janela',
    'Altura da janela',
  ]);
  perto(await caixa(page, '.campo__entrada', 0), { x: 165, y: 655, w: 289, h: 44 });
  perto(await caixa(page, '.campo__entrada', 1), { x: 470, y: 655, w: 290, h: 44 });
  perto(await caixa(page, '.campo__entrada', 2), { y: 800 });
  perto(await caixa(page, '.campo__entrada', 4), { y: 945 });
  await expect(page.locator('.campo__unidade')).toHaveText(['m', 'm', 'm', 'm', 'm', 'm']);
  // T1-S06: LIMPAR e nenhum botão de calcular
  perto(await caixa(page, '.limpar__botao'), { x: 646, y: 1017, w: 114, h: 44 });
  await expect(page.getByRole('button')).toHaveCount(7);
  await expect(page.getByRole('button', { name: /calcular/i })).toHaveCount(0);
  // T1-S08: nada abaixo; página com 1160 px
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(1160);
  await expect(page.locator('footer')).toHaveCount(0);
  // ADR8: cabeçalho, navegação e caminho só visuais
  await expect(page.locator('a')).toHaveCount(0);
  await expect(page.locator('.cabecalho button, .navegacao button')).toHaveCount(0);
}

test('CA25: no estado de abertura a tela tem os blocos, campos, rótulos, escolhas, aviso e Limpar de M2', async ({
  page,
}) => {
  await abrirEm1440(page);
  await conferirBlocosComuns(page);
  // T1-S12: paredes vazias com 0,00 de ajuda
  for (const i of [0, 1]) {
    const campo = page.locator('.campo__entrada').nth(i);
    await expect(campo).toHaveValue('');
    await expect(campo).toHaveAttribute('placeholder', '0,00');
  }
  // T1-S13: painel com a mensagem
  perto(await caixa(page, '.painel'), { x: 821, y: 312, w: 483, h: 165 });
  await expect(page.getByTestId('aviso')).toHaveText(MSG_PAREDES);
  expect(await estilo(page, '.aviso', 'color')).toBe('rgb(102, 102, 102)');
  await expect(page.getByTestId('valores-resultado')).toHaveCount(0);
});

test('CA26: com 14,00 × 2,70 a tela tem os blocos, campos, rótulos, escolhas, itens de resultado e Limpar de M1', async ({
  page,
}) => {
  await abrirEm1440(page);
  await paredes(page, '14,00', '2,70');
  await page.locator('body').click({ position: { x: 5, y: 1150 } });
  await conferirBlocosComuns(page);
  // T1-S07: painel com resultado
  perto(await caixa(page, '.painel'), { x: 821, y: 312, w: 483, h: 584 });
  await expect(page.getByTestId('destaque-galoes')).toHaveText('2 galões de 3,6 L');
  await expect(page.getByTestId('linha-selecao')).toHaveText('Fosco Sempre Limpo · 2 demãos');
  await expect(page.locator('.item__rotulo')).toHaveText([
    'Área das paredes',
    'Porta e janela',
    'Área a pintar',
    'Tinta necessária',
  ]);
  await expect(page.locator('.item__sub')).toHaveText([
    '14,00 m × 2,70 m',
    'descontadas da área',
    '10 m² por litro, por demão',
  ]);
  await expect(page.locator('.item__valor')).toHaveText(['37,80 m²', '2,88 m²', '34,92 m²', '6,984 L']);
  perto(await caixa(page, '.itens'), { y: 486, w: 425 });
  perto(await caixa(page, '.custo'), { y: 771 });
  expect(await estilo(page, '.custo', 'border-top-width')).toBe('2px');
  await expect(page.locator('.custo__rotulo')).toHaveText('Custo estimado');
  await expect(page.getByTestId('custo')).toHaveText('R$ 379,80');
  await expect(page.getByTestId('detalhe-custo')).toHaveText('2 galões de R$ 189,90. Sobram 0,216 L.');
  expect(await estilo(page, '.destaque__numero', 'color')).toBe('rgb(246, 102, 2)');
  await expect(page.getByTestId('aviso')).toHaveCount(0);
});

test('T1-S01, T1-S02, T1-S03 (ADR8): clicar no logotipo, no menu, em Fale com a gente e em Início não muda a página', async ({
  page,
}) => {
  await abrirEm1440(page);
  const endereco = page.url();
  for (const alvo of [
    page.locator('.logo'),
    page.locator('.cabecalho__contato'),
    ...['Produtos', 'Cores', 'Ideias de pintura', 'Calculadora de tinta'].map((t) =>
      page.locator('.navegacao__item', { hasText: t }),
    ),
    page.locator('.abertura__caminho'),
  ]) {
    await alvo.click();
    expect(page.url()).toBe(endereco);
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Quanto de tinta este cômodo precisa?');
});

test('T1-S11 (ADR7): mudar a altura para 0 troca só o painel; campos e escolhas continuam', async ({ page }) => {
  await abrirEm1440(page);
  await paredes(page, '14,00', '2,70');
  const cartaoAntes = await caixa(page, '.cartao');
  await page.getByLabel('Altura das paredes').fill('0');
  await expect(page.getByTestId('aviso')).toHaveText(MSG_PAREDES);
  perto(await caixa(page, '.cartao'), cartaoAntes, 0);
  await expect(page.getByLabel('Comprimento total das paredes')).toHaveValue('14,00');
  await expect(page.getByLabel('Altura das paredes')).toHaveValue('0');
});
