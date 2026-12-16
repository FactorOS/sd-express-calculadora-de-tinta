import { type Page, expect, test } from '@playwright/test';
import { abrir, escolherDemaos, escolherLinha, esperarAbertura, paredes } from './apoio';

async function preencherCA22(page: Page) {
  await abrir(page);
  await paredes(page, '14,00', '2,70');
  await escolherLinha(page, 'Toque Fosco Completo');
  await escolherDemaos(page, 3);
  await expect(page.getByTestId('tinta-necessaria')).toHaveText('11,640 L');
}

async function semArmazenamento(page: Page) {
  const guardado = await page.evaluate(async () => {
    const bancos = 'databases' in indexedDB ? await indexedDB.databases() : [];
    return {
      local: localStorage.length,
      sessao: sessionStorage.length,
      cookies: document.cookie,
      indexedDB: bancos.length,
      caches: 'caches' in window ? (await caches.keys()).length : 0,
    };
  });
  expect(guardado).toEqual({ local: 0, sessao: 0, cookies: '', indexedDB: 0, caches: 0 });
  expect(await page.context().cookies()).toEqual([]);
  expect(new URL(page.url()).search).toBe('');
}

test('CA22: recarregar a página volta à abertura, sem nenhum valor informado antes', async ({ page }) => {
  await preencherCA22(page);
  await page.reload();
  await esperarAbertura(page);
  await expect(page.getByTestId('valores-resultado')).toHaveCount(0);
  await semArmazenamento(page);
});

test('CA23: fechar a aba e abrir a página de novo volta à abertura', async ({ context }) => {
  const aba = await context.newPage();
  await preencherCA22(aba);
  await semArmazenamento(aba);
  await aba.close();
  const nova = await context.newPage();
  await abrir(nova);
  await esperarAbertura(nova);
  await expect(nova.getByTestId('valores-resultado')).toHaveCount(0);
  await semArmazenamento(nova);
});

test('CA24: o exemplo conferido mostra o resultado sem pedir login, conta, senha ou dado pessoal', async ({ page }) => {
  await abrir(page);
  const pedeDado = page.locator(
    'input[type=password], input[type=email], input[type=tel], input[autocomplete~="username"], form[action]',
  );
  await expect(pedeDado).toHaveCount(0);
  await expect(page.getByText(/login|entrar|senha|cadastr|e-mail|cpf/i)).toHaveCount(0);
  await paredes(page, '14,00', '2,70');
  await expect(page.getByTestId('galoes')).toHaveText('2');
  await expect(page.getByTestId('custo')).toHaveText('R$ 379,80');
  await expect(page.getByRole('textbox')).toHaveCount(6);
  await expect(pedeDado).toHaveCount(0);
  await expect(page.getByText(/login|entrar|senha|cadastr|e-mail|cpf/i)).toHaveCount(0);
});
