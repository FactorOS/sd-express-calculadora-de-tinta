import { type Page, expect } from '@playwright/test';

export const CAMPOS = {
  comprimento: 'Comprimento total das paredes',
  alturaParedes: 'Altura das paredes',
  larguraPorta: 'Largura da porta',
  alturaPorta: 'Altura da porta',
  larguraJanela: 'Largura da janela',
  alturaJanela: 'Altura da janela',
} as const;

export const MSG_PAREDES = 'Informe o comprimento total e a altura das paredes para ver o resultado.';
export const MSG_ABERTURAS = 'A porta e a janela somam mais que as paredes. Revise as medidas.';

export async function abrir(page: Page) {
  await page.goto('/');
  await expect(page.getByLabel(CAMPOS.comprimento)).toBeVisible();
}

/** Preenche um campo como a pessoa: apaga e digita o texto. */
export async function digitar(page: Page, rotulo: string, texto: string) {
  const campo = page.getByLabel(rotulo, { exact: true });
  await campo.fill('');
  await campo.pressSequentially(texto);
}

export async function paredes(page: Page, comprimento: string, altura: string) {
  await digitar(page, CAMPOS.comprimento, comprimento);
  await digitar(page, CAMPOS.alturaParedes, altura);
}

export function grupoLinha(page: Page) {
  return page.getByRole('group', { name: 'Linha de tinta' });
}

export function grupoDemaos(page: Page) {
  return page.getByRole('group', { name: 'Demãos' });
}

export async function escolherLinha(page: Page, nome: string) {
  await grupoLinha(page).getByRole('button', { name: nome, exact: true }).click();
}

export async function escolherDemaos(page: Page, n: 1 | 2 | 3) {
  await grupoDemaos(page).getByRole('button', { name: String(n), exact: true }).click();
}

/** Confere o estado de abertura (RN5). */
export async function esperarAbertura(page: Page) {
  await expect(page.getByLabel(CAMPOS.comprimento)).toHaveValue('');
  await expect(page.getByLabel(CAMPOS.alturaParedes)).toHaveValue('');
  await expect(page.getByLabel(CAMPOS.larguraPorta)).toHaveValue('0,80');
  await expect(page.getByLabel(CAMPOS.alturaPorta)).toHaveValue('2,10');
  await expect(page.getByLabel(CAMPOS.larguraJanela)).toHaveValue('1,20');
  await expect(page.getByLabel(CAMPOS.alturaJanela)).toHaveValue('1,00');
  await expect(grupoLinha(page).getByRole('button', { pressed: true })).toHaveText(['Fosco Sempre Limpo']);
  await expect(grupoDemaos(page).getByRole('button', { pressed: true })).toHaveText(['2']);
}
