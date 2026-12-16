import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('RN15: o resultado atualiza sozinho, sem botão de calcular', () => {
  it('mudar medida, linha ou demãos refaz o resultado sem outra ação', async () => {
    const user = userEvent.setup();
    render(<App />);
    const painel = screen.getByTestId('painel-resultado');
    expect(within(painel).getByTestId('aviso')).toHaveTextContent(
      'Informe o comprimento total e a altura das paredes para ver o resultado.',
    );
    await user.type(screen.getByLabelText('Comprimento total das paredes'), '14,00');
    await user.type(screen.getByLabelText('Altura das paredes'), '2,70');
    expect(screen.getByTestId('tinta-necessaria')).toHaveTextContent('6,984 L');
    await user.click(screen.getByRole('button', { name: 'Toque Fosco Completo' }));
    expect(screen.getByTestId('tinta-necessaria')).toHaveTextContent('7,760 L');
    await user.click(screen.getByRole('button', { name: '3' }));
    expect(screen.getByTestId('tinta-necessaria')).toHaveTextContent('11,640 L');
    await user.clear(screen.getByLabelText('Altura das paredes'));
    expect(within(painel).getByTestId('aviso')).toBeInTheDocument();
  });

  it('a tela não tem botão de calcular: só as 3 linhas, as 3 demãos e o LIMPAR', () => {
    render(<App />);
    const botoes = screen.getAllByRole('button');
    expect(botoes).toHaveLength(7);
    expect(botoes.map((b) => b.textContent)).not.toContain('Calcular');
    expect(screen.queryByRole('button', { name: /calcular/i })).toBeNull();
  });
});

describe('ADR9 no painel: concordância de galões e demãos', () => {
  it('1 demão e 1 galão no singular', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Comprimento total das paredes'), '14,00');
    await user.type(screen.getByLabelText('Altura das paredes'), '2,70');
    await user.click(screen.getByRole('button', { name: '1' }));
    expect(screen.getByTestId('linha-selecao')).toHaveTextContent('Fosco Sempre Limpo · 1 demão');
    expect(screen.getByTestId('destaque-galoes')).toHaveTextContent('1 galão de 3,6 L');
    expect(screen.getByTestId('detalhe-custo')).toHaveTextContent('1 galão de R$ 189,90. Sobram 0,108 L.');
  });
});
