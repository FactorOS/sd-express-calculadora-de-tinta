import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AberturaPagina, Cabecalho } from './Cabecalho';

describe('ADR8: cabeçalho, navegação e caminho só visuais', () => {
  it('não têm link, botão nem foco de teclado', () => {
    const { container } = render(
      <>
        <Cabecalho />
        <AberturaPagina />
      </>,
    );
    expect(container.querySelectorAll('a, button, [tabindex], [href], [onclick]')).toHaveLength(0);
    expect(container.textContent).toContain('Produtos');
    expect(container.textContent).toContain('Fale com a gente');
    expect(container.textContent).toContain('Início / Calculadora de tinta');
  });
});
