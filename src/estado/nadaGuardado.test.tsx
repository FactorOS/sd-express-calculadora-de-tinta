import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';

function arquivosDoCodigo(pasta: string): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) return arquivosDoCodigo(caminho);
    return /\.(ts|tsx)$/.test(nome) && !/\.test\.tsx?$/.test(nome) ? [caminho] : [];
  });
}

describe('RN4: nada fica guardado', () => {
  it('o código não usa armazenamento do navegador nem a query string', () => {
    const proibidos = /localStorage|sessionStorage|indexedDB|document\.cookie|caches\.|location\.search|history\.(push|replace)State/;
    for (const arquivo of arquivosDoCodigo(join(__dirname, '..'))) {
      expect(readFileSync(arquivo, 'utf8'), arquivo).not.toMatch(proibidos);
    }
  });

  it('preencher e escolher não grava nada; montar de novo abre no estado de abertura', async () => {
    const user = userEvent.setup();
    const primeira = render(<App />);
    await user.type(screen.getByLabelText('Comprimento total das paredes'), '14,00');
    await user.click(screen.getByRole('button', { name: 'Toque Fosco Completo' }));
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
    expect(document.cookie).toBe('');
    primeira.unmount();
    render(<App />);
    expect(screen.getByLabelText('Comprimento total das paredes')).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Fosco Sempre Limpo' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('os campos não pedem autocompletar nem dado pessoal', () => {
    render(<App />);
    for (const campo of screen.getAllByRole('textbox')) {
      expect(campo).toHaveAttribute('autocomplete', 'off');
    }
    expect(document.querySelector('input[type=password], input[type=email]')).toBeNull();
  });
});
