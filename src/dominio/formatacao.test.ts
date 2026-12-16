import { describe, expect, it } from 'vitest';
import { formatarArea, formatarLitros, formatarMetros, formatarReais, textoDemaos, textoGaloes } from './formatacao';

describe('RN16: números em formato brasileiro', () => {
  it('áreas com vírgula, 2 casas e m²', () => {
    expect(formatarArea(349200)).toBe('34,92 m²');
    expect(formatarArea(378000)).toBe('37,80 m²');
  });

  it('áreas arredondadas meio para cima sobre o valor exato (ADR3)', () => {
    expect(formatarArea(360010)).toBe('36,00 m²');
    expect(formatarArea(360050)).toBe('36,01 m²');
    expect(formatarArea(360049)).toBe('36,00 m²');
  });

  it('litros com 3 casas e L', () => {
    expect(formatarLitros(6984)).toBe('6,984 L');
    expect(formatarLitros(216)).toBe('0,216 L');
    expect(formatarLitros(11640)).toBe('11,640 L');
  });

  it('custo com R$ e 2 casas', () => {
    expect(formatarReais(37980)).toBe('R$ 379,80');
    expect(formatarReais(18990)).toBe('R$ 189,90');
  });

  it('milhar com ponto', () => {
    expect(formatarReais(20362740)).toBe('R$ 203.627,40');
    expect(formatarLitros(3332667)).toBe('3.332,667 L');
  });

  it('medidas das paredes com 2 casas e m', () => {
    expect(formatarMetros(1400)).toBe('14,00 m');
    expect(formatarMetros(270)).toBe('2,70 m');
  });
});

describe('ADR9: concordância de número', () => {
  it('galão no singular com 1 e no plural com 2 ou mais', () => {
    expect(textoGaloes(1)).toBe('1 galão');
    expect(textoGaloes(2)).toBe('2 galões');
  });

  it('demão no singular com 1 e no plural com 2 ou 3', () => {
    expect(textoDemaos(1)).toBe('1 demão');
    expect(textoDemaos(2)).toBe('2 demãos');
    expect(textoDemaos(3)).toBe('3 demãos');
  });
});
