import { expect, test } from '@playwright/test';
import {
  CAMPOS,
  MSG_ABERTURAS,
  MSG_PAREDES,
  abrir,
  digitar,
  escolherDemaos,
  escolherLinha,
  paredes,
} from './apoio';

const painel = (page: import('@playwright/test').Page) => page.getByTestId('painel-resultado');

async function exemploConferido(page: import('@playwright/test').Page) {
  await abrir(page);
  await paredes(page, '14,00', '2,70');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('6,984 L');
}

async function semValores(page: import('@playwright/test').Page) {
  await expect(page.getByTestId('valores-resultado')).toHaveCount(0);
  for (const id of ['galoes', 'area-paredes', 'area-aberturas', 'area-pintar', 'tinta-necessaria', 'custo', 'sobra']) {
    await expect(page.getByTestId(id)).toHaveCount(0);
  }
}

test('CA1: 14,00 e 2,70 nas paredes mostram área a pintar de 34,92 m², com porta e janela descontadas', async ({ page }) => {
  await abrir(page);
  await page.getByLabel(CAMPOS.comprimento).pressSequentially('14,00');
  await page.getByLabel(CAMPOS.alturaParedes).pressSequentially('2,70');
  await expect(page.getByLabel(CAMPOS.comprimento)).toHaveValue('14,00');
  await expect(page.getByLabel(CAMPOS.alturaParedes)).toHaveValue('2,70');
  await expect(page.getByTestId('area-pintar')).toHaveText('34,92 m²');
  await expect(page.getByTestId('area-aberturas')).toHaveText('2,88 m²');
});

test('CA2: largura da porta 0 passa porta e janela a 1,20 m² e área a pintar a 36,60 m²', async ({ page }) => {
  await exemploConferido(page);
  await expect(page.getByTestId('area-pintar')).toHaveText('34,92 m²');
  await digitar(page, CAMPOS.larguraPorta, '0');
  await expect(page.getByTestId('area-aberturas')).toHaveText('1,20 m²');
  await expect(page.getByTestId('area-pintar')).toHaveText('36,60 m²');
});

test('CA7: Rende & Cobre Muito mostra 5,820 L, 2 galões, R$ 319,80 e sobra de 1,380 L', async ({ page }) => {
  await exemploConferido(page);
  await escolherLinha(page, 'Rende & Cobre Muito');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('5,820 L');
  await expect(page.getByTestId('galoes')).toHaveText('2');
  await expect(page.getByTestId('custo')).toHaveText('R$ 319,80');
  await expect(page.getByTestId('sobra')).toHaveText('1,380 L');
  await expect(page.getByTestId('detalhe-custo')).toHaveText('2 galões de R$ 159,90. Sobram 1,380 L.');
  await expect(page.getByText('12 m² por litro, por demão')).toBeVisible();
});

test('CA10: paredes 14,00 × 2,70 mostram 37,80 m², 2,88 m² e 34,92 m²', async ({ page }) => {
  await abrir(page);
  await paredes(page, '14,00', '2,70');
  await expect(page.getByTestId('area-paredes')).toHaveText('37,80 m²');
  await expect(page.getByTestId('area-aberturas')).toHaveText('2,88 m²');
  await expect(page.getByTestId('area-pintar')).toHaveText('34,92 m²');
});

test('CA11: Fosco Sempre Limpo e 2 demãos mostram tinta necessária de 6,984 L', async ({ page }) => {
  await exemploConferido(page);
  await expect(page.getByTestId('area-pintar')).toHaveText('34,92 m²');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('6,984 L');
});

test('CA12: mostra 2 galões de 3,6 L, custo de R$ 379,80 e sobra de 0,216 L', async ({ page }) => {
  await exemploConferido(page);
  await expect(page.getByTestId('destaque-galoes')).toHaveText('2 galões de 3,6 L');
  await expect(page.getByTestId('custo')).toHaveText('R$ 379,80');
  await expect(page.getByTestId('sobra')).toHaveText('0,216 L');
});

test('CA13: 97,30 × 0,37 com 1 demão mostra 2 galões e R$ 379,80, não 1 galão', async ({ page }) => {
  await abrir(page);
  await digitar(page, CAMPOS.larguraPorta, '0');
  await digitar(page, CAMPOS.larguraJanela, '0');
  await escolherDemaos(page, 1);
  await paredes(page, '97,30', '0,37');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('3,600 L');
  await expect(page.getByTestId('galoes')).toHaveText('2');
  await expect(page.getByTestId('custo')).toHaveText('R$ 379,80');
});

test('CA14: escolher Toque Fosco Completo mostra em menos de 1 s 7,760 L, 3 galões, R$ 659,70 e sobra de 3,040 L', async ({
  page,
}) => {
  await exemploConferido(page);
  await expect(page.getByTestId('custo')).toHaveText('R$ 379,80');
  await expect(page.getByTestId('sobra')).toHaveText('0,216 L');
  const inicio = Date.now();
  await escolherLinha(page, 'Toque Fosco Completo');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('7,760 L', { timeout: 1000 });
  await expect(page.getByTestId('galoes')).toHaveText('3', { timeout: 1000 });
  await expect(page.getByTestId('custo')).toHaveText('R$ 659,70', { timeout: 1000 });
  await expect(page.getByTestId('sobra')).toHaveText('3,040 L', { timeout: 1000 });
  expect(Date.now() - inicio).toBeLessThan(1000);
  await expect(page.getByRole('button', { name: /calcular/i })).toHaveCount(0);
});

test('CA15: escolher 3 demãos mostra em menos de 1 s 11,640 L, 4 galões, R$ 879,60 e sobra de 2,760 L', async ({
  page,
}) => {
  await exemploConferido(page);
  await escolherLinha(page, 'Toque Fosco Completo');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('7,760 L');
  await expect(page.getByTestId('galoes')).toHaveText('3');
  const inicio = Date.now();
  await escolherDemaos(page, 3);
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('11,640 L', { timeout: 1000 });
  await expect(page.getByTestId('galoes')).toHaveText('4', { timeout: 1000 });
  await expect(page.getByTestId('custo')).toHaveText('R$ 879,60', { timeout: 1000 });
  await expect(page.getByTestId('sobra')).toHaveText('2,760 L', { timeout: 1000 });
  expect(Date.now() - inicio).toBeLessThan(1000);
});

test('CA16: números em formato brasileiro (37,80 m², 2,88 m², 34,92 m², 6,984 L, 0,216 L, R$ 379,80)', async ({ page }) => {
  await exemploConferido(page);
  await expect(page.getByTestId('area-paredes')).toHaveText('37,80 m²');
  await expect(page.getByTestId('area-aberturas')).toHaveText('2,88 m²');
  await expect(page.getByTestId('area-pintar')).toHaveText('34,92 m²');
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('6,984 L');
  await expect(page.getByTestId('sobra')).toHaveText('0,216 L');
  await expect(page.getByTestId('custo')).toHaveText('R$ 379,80');
});

test('CA17: ao abrir, com paredes vazias, nenhum valor aparece e a tela pede as paredes', async ({ page }) => {
  await abrir(page);
  await expect(page.getByLabel(CAMPOS.comprimento)).toHaveValue('');
  await semValores(page);
  await expect(painel(page).getByTestId('aviso')).toHaveText(MSG_PAREDES);
});

test('CA18: altura das paredes 0 some com os valores e mostra o pedido das paredes', async ({ page }) => {
  await exemploConferido(page);
  await digitar(page, CAMPOS.alturaParedes, '0');
  await semValores(page);
  await expect(painel(page).getByTestId('aviso')).toHaveText(MSG_PAREDES);
  await expect(page.getByLabel(CAMPOS.comprimento)).toHaveValue('14,00');
  await expect(page.getByLabel(CAMPOS.alturaParedes)).toHaveValue('0');
});

test('CA19: paredes 1,00 × 1,00 com porta e janela de abertura mostram o aviso de porta e janela', async ({ page }) => {
  await abrir(page);
  await paredes(page, '1,00', '1,00');
  await semValores(page);
  await expect(painel(page).getByTestId('aviso')).toHaveText(MSG_ABERTURAS);
});

test('CA20: paredes 1,68 × 1,00 iguais à porta 0,80 × 2,10 (janela 0) mostram o aviso de porta e janela', async ({
  page,
}) => {
  await abrir(page);
  await digitar(page, CAMPOS.larguraJanela, '0');
  await paredes(page, '1,68', '1,00');
  await semValores(page);
  await expect(painel(page).getByTestId('aviso')).toHaveText(MSG_ABERTURAS);
});
