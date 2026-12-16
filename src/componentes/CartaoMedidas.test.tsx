import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('RN1: um cômodo, uma porta e uma janela', () => {
  it('tem exatamente seis campos de medida: paredes, uma porta e uma janela', () => {
    render(<App />);
    expect(screen.getAllByRole('textbox')).toHaveLength(6);
    for (const rotulo of [
      'Comprimento total das paredes',
      'Altura das paredes',
      'Largura da porta',
      'Altura da porta',
      'Largura da janela',
      'Altura da janela',
    ]) {
      expect(screen.getByLabelText(rotulo)).toBeInTheDocument();
    }
  });

  it('não há botão ou link para acrescentar outro cômodo, porta ou janela', () => {
    render(<App />);
    expect(screen.queryByRole('link')).toBeNull();
    for (const b of screen.getAllByRole('button')) {
      expect(b.textContent ?? '').not.toMatch(/acrescentar|adicionar|\+/i);
    }
  });
});
