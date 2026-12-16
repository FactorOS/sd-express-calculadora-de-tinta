import { describe, expect, it } from 'vitest';
import { CATALOGO, DEMAOS, ehDemaos, linhaPorCodigo } from './catalogo';

describe('RN6: linha de tinta, escolha única entre três', () => {
  it('oferece exatamente as três linhas do catálogo, na ordem', () => {
    expect(CATALOGO.map((l) => l.nome)).toEqual([
      'Rende & Cobre Muito',
      'Fosco Sempre Limpo',
      'Toque Fosco Completo',
    ]);
  });

  it('cada linha tem o rendimento (RN9) e o preço do galão (RN11) do catálogo', () => {
    expect(linhaPorCodigo('rende_cobre_muito')).toMatchObject({ rendimento: 12, precoGalaoCentavos: 15990 });
    expect(linhaPorCodigo('fosco_sempre_limpo')).toMatchObject({ rendimento: 10, precoGalaoCentavos: 18990 });
    expect(linhaPorCodigo('toque_fosco_completo')).toMatchObject({ rendimento: 9, precoGalaoCentavos: 21990 });
  });
});

describe('RN7: demãos 1, 2 ou 3', () => {
  it('oferece só 1, 2 e 3', () => {
    expect([...DEMAOS]).toEqual([1, 2, 3]);
  });

  it('outra quantidade não é demão válida', () => {
    expect(ehDemaos(0)).toBe(false);
    expect(ehDemaos(4)).toBe(false);
    expect(ehDemaos(2)).toBe(true);
  });
});
