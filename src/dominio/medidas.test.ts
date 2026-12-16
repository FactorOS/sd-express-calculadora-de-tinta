import { describe, expect, it } from 'vitest';
import { aceitaTextoMedida, paraCentimetros } from './medidas';

/** Simula a digitação tecla a tecla com o filtro do campo. */
function digitar(teclas: string[], inicial = ''): string {
  return teclas.reduce((atual, tecla) => {
    const proximo = atual + tecla;
    return aceitaTextoMedida(proximo) ? proximo : atual;
  }, inicial);
}

describe('RN2: medida de 0 a 99,99 com até 2 casas', () => {
  it('aceita 0, 99,99 e valores com até 2 casas', () => {
    for (const t of ['0', '00', '1', '14,00', '2,70', '99,99', '0,05']) {
      expect(aceitaTextoMedida(t)).toBe(true);
    }
  });

  it('recusa o dígito que passaria de 99,99 (100) e a terceira casa decimal', () => {
    expect(aceitaTextoMedida('100')).toBe(false);
    expect(aceitaTextoMedida('14,555')).toBe(false);
    expect(digitar(['1', '0', '0'])).toBe('10');
    expect(digitar(['9', '9', ',', '9', '9', '9'])).toBe('99,99');
  });
});

describe('RN3: só dígitos e uma vírgula', () => {
  it('recusa letra, ponto, espaço, sinal e segunda vírgula', () => {
    for (const t of ['1a', '1.5', '1 ', '-1', '+1', '14,0,5', 'e']) {
      expect(aceitaTextoMedida(t)).toBe(false);
    }
  });

  it('a primeira vírgula entra como separador decimal', () => {
    expect(digitar(['1', '2', ',', '5', 'a', ',', '3', '4'])).toBe('12,53');
  });
});

describe('conversão para centímetros inteiros (ADR4, ADR5, ADR6)', () => {
  it.each([
    ['', 0],
    [',', 0],
    ['0', 0],
    ['00', 0],
    ['12,', 1200],
    [',5', 50],
    ['1,5', 150],
    ['0,05', 5],
    ['14,00', 1400],
    ['2,70', 270],
    ['99,99', 9999],
    ['97,30', 9730],
    ['0,37', 37],
  ])('%j vale %i cm', (texto, cm) => {
    expect(paraCentimetros(texto)).toBe(cm);
  });

  it('não converte texto fora do filtro', () => {
    expect(() => paraCentimetros('1a')).toThrow();
  });
});
