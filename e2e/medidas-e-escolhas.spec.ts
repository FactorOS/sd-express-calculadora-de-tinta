import { expect, test } from '@playwright/test';
import {
  CAMPOS,
  abrir,
  digitar,
  escolherDemaos,
  escolherLinha,
  esperarAbertura,
  grupoDemaos,
  grupoLinha,
  paredes,
} from './apoio';

test('CA3: digitar 9, 9, vírgula, 9 e 9 deixa 99,99 no campo', async ({ page }) => {
  await abrir(page);
  const campo = page.getByLabel(CAMPOS.comprimento);
  await expect(campo).toHaveValue('');
  await campo.pressSequentially('99,99');
  await expect(campo).toHaveValue('99,99');
});

test('CA4: 1, 2, vírgula, 5, a, vírgula, 3 e 4 deixa 12,53 no campo', async ({ page }) => {
  await abrir(page);
  const campo = page.getByLabel(CAMPOS.comprimento);
  for (const tecla of ['1', '2', ',', '5', 'a', ',', '3', '4']) {
    await campo.press(tecla);
  }
  await expect(campo).toHaveValue('12,53');
});

test('CA5: 1, 0 e 0 na altura das paredes deixa 10 no campo', async ({ page }) => {
  await abrir(page);
  const campo = page.getByLabel(CAMPOS.alturaParedes);
  await expect(campo).toHaveValue('');
  for (const tecla of ['1', '0', '0']) {
    await campo.press(tecla);
  }
  await expect(campo).toHaveValue('10');
});

test('CA6: a linha oferece exatamente três opções e Rende & Cobre Muito fica escolhida', async ({ page }) => {
  await abrir(page);
  await expect(grupoLinha(page).getByRole('button', { pressed: true })).toHaveText(['Fosco Sempre Limpo']);
  await escolherLinha(page, 'Rende & Cobre Muito');
  await expect(grupoLinha(page).getByRole('button')).toHaveText([
    'Rende & Cobre Muito',
    'Fosco Sempre Limpo',
    'Toque Fosco Completo',
  ]);
  await expect(grupoLinha(page).getByRole('button', { pressed: true })).toHaveText(['Rende & Cobre Muito']);
  await expect(grupoLinha(page).getByRole('button', { name: 'Fosco Sempre Limpo' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

test('CA8: as demãos oferecem só 1, 2 e 3; 1 fica escolhida e 2 deixa de estar', async ({ page }) => {
  await abrir(page);
  await expect(grupoDemaos(page).getByRole('button', { pressed: true })).toHaveText(['2']);
  await escolherDemaos(page, 1);
  await expect(grupoDemaos(page).getByRole('button')).toHaveText(['1', '2', '3']);
  await expect(grupoDemaos(page).getByRole('button', { pressed: true })).toHaveText(['1']);
  await expect(grupoDemaos(page).getByRole('button', { name: '2', exact: true })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

test('CA9: ao abrir, paredes vazias, porta 0,80 e 2,10, janela 1,20 e 1,00, Fosco Sempre Limpo e 2 demãos', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await abrir(page);
  await esperarAbertura(page);
});

test('CA21: Limpar volta a Fosco Sempre Limpo, 2 demãos, paredes vazias, porta 0,80 × 2,10 e janela 1,20 × 1,00', async ({
  page,
}) => {
  await abrir(page);
  await paredes(page, '14,00', '2,70');
  await digitar(page, CAMPOS.larguraPorta, '1,00');
  await digitar(page, CAMPOS.alturaPorta, '2,20');
  await digitar(page, CAMPOS.larguraJanela, '1,50');
  await digitar(page, CAMPOS.alturaJanela, '1,20');
  await escolherLinha(page, 'Toque Fosco Completo');
  await escolherDemaos(page, 3);
  await expect(page.getByLabel(CAMPOS.larguraPorta)).toHaveValue('1,00');
  await page.getByRole('button', { name: 'LIMPAR' }).click();
  await esperarAbertura(page);
});
