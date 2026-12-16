import { describe, expect, it } from 'vitest';
import {
  type EntradaCalculo,
  MENSAGEM_ABERTURAS_EXCEDEM,
  MENSAGEM_SEM_PAREDES,
  calcular,
  calcularGaloes,
} from './calculo';
import { formatarArea, formatarLitros, formatarReais } from './formatacao';

const EXEMPLO: EntradaCalculo = {
  comprimentoParedes: '14,00',
  alturaParedes: '2,70',
  larguraPorta: '0,80',
  alturaPorta: '2,10',
  larguraJanela: '1,20',
  alturaJanela: '1,00',
  linha: 'fosco_sempre_limpo',
  demaos: 2,
};

function comResultado(e: EntradaCalculo) {
  const r = calcular(e);
  if (r.situacao !== 'com_resultado') throw new Error(`esperava resultado, veio ${r.situacao}`);
  return r;
}

describe('RN8: áreas', () => {
  it('paredes = comprimento × altura; porta e janela = soma; a pintar = diferença', () => {
    const r = comResultado(EXEMPLO);
    expect(formatarArea(r.areaParedesCm2)).toBe('37,80 m²');
    expect(formatarArea(r.areaAberturasCm2)).toBe('2,88 m²');
    expect(formatarArea(r.areaPintarCm2)).toBe('34,92 m²');
  });

  it('RN1: porta com uma medida zerada tem área zero e não é descontada', () => {
    const r = comResultado({ ...EXEMPLO, larguraPorta: '0' });
    expect(formatarArea(r.areaAberturasCm2)).toBe('1,20 m²');
    expect(formatarArea(r.areaPintarCm2)).toBe('36,60 m²');
  });

  it('ADR4: porta vazia ou só vírgula vale zero', () => {
    expect(comResultado({ ...EXEMPLO, alturaPorta: '' }).areaAberturasCm2).toBe(12000);
    expect(comResultado({ ...EXEMPLO, alturaPorta: ',' }).areaAberturasCm2).toBe(12000);
  });
});

describe('RN9: tinta necessária', () => {
  it('área × demãos ÷ rendimento, com 3 casas', () => {
    expect(formatarLitros(comResultado(EXEMPLO).litrosMlExibicao)).toBe('6,984 L');
    expect(formatarLitros(comResultado({ ...EXEMPLO, linha: 'rende_cobre_muito' }).litrosMlExibicao)).toBe('5,820 L');
    expect(formatarLitros(comResultado({ ...EXEMPLO, linha: 'toque_fosco_completo' }).litrosMlExibicao)).toBe('7,760 L');
    expect(formatarLitros(comResultado({ ...EXEMPLO, demaos: 1 }).litrosMlExibicao)).toBe('3,492 L');
  });
});

describe('RN10: galões arredondados para cima, nunca falta tinta', () => {
  it('exemplo conferido: 6,984 ÷ 3,6 = 1,94 → 2', () => {
    expect(comResultado(EXEMPLO).galoes).toBe(2);
  });

  it('3,6001 L (97,30 × 0,37, 1 demão, rendimento 10) dá 2 galões, mesmo exibindo 3,600 L', () => {
    const r = comResultado({
      ...EXEMPLO,
      comprimentoParedes: '97,30',
      alturaParedes: '0,37',
      larguraPorta: '0',
      larguraJanela: '0',
      demaos: 1,
    });
    expect(r.areaPintarCm2).toBe(360010);
    expect(formatarLitros(r.litrosMlExibicao)).toBe('3,600 L');
    expect(r.galoes).toBe(2);
    expect(formatarReais(r.custoCentavos)).toBe('R$ 379,80');
  });

  it('volume exatamente igual a n galões não pede um a mais', () => {
    // 36 m² × 1 ÷ 10 = 3,6 L → 1 galão (o ponto flutuante daria 1,0000000000000002)
    expect(calcularGaloes(360000, 1, 10)).toBe(1);
  });
});

describe('RN11: custo = galões × preço da linha', () => {
  it.each([
    ['fosco_sempre_limpo', 2, 'R$ 379,80'],
    ['rende_cobre_muito', 2, 'R$ 319,80'],
    ['toque_fosco_completo', 2, 'R$ 659,70'],
    ['toque_fosco_completo', 3, 'R$ 879,60'],
    ['fosco_sempre_limpo', 1, 'R$ 189,90'],
  ] as const)('%s com %i demãos custa %s', (linha, demaos, custo) => {
    expect(formatarReais(comResultado({ ...EXEMPLO, linha, demaos }).custoCentavos)).toBe(custo);
  });
});

describe('RN12: sobra = galões × 3,6 − litros', () => {
  it.each([
    ['fosco_sempre_limpo', 2, '0,216 L'],
    ['rende_cobre_muito', 2, '1,380 L'],
    ['toque_fosco_completo', 2, '3,040 L'],
    ['toque_fosco_completo', 3, '2,760 L'],
    ['fosco_sempre_limpo', 1, '0,108 L'],
  ] as const)('%s com %i demãos sobra %s', (linha, demaos, sobra) => {
    expect(formatarLitros(comResultado({ ...EXEMPLO, linha, demaos }).sobraMlExibicao)).toBe(sobra);
  });
});

describe('RN13: sem comprimento ou sem altura das paredes não há resultado', () => {
  it.each([
    ['', '2,70'],
    ['14,00', ''],
    ['0', '2,70'],
    ['14,00', '0'],
    [',', '2,70'],
    ['', ''],
  ])('paredes %j × %j mostram o pedido das paredes', (comprimento, altura) => {
    expect(calcular({ ...EXEMPLO, comprimentoParedes: comprimento, alturaParedes: altura })).toEqual({
      situacao: 'sem_paredes',
      mensagem: MENSAGEM_SEM_PAREDES,
    });
  });

  it('RN13 vem antes da RN14: paredes vazias com porta e janela de abertura pedem as paredes', () => {
    expect(calcular({ ...EXEMPLO, comprimentoParedes: '', alturaParedes: '' }).situacao).toBe('sem_paredes');
  });
});

describe('RN14: porta e janela com área igual ou maior que as paredes', () => {
  it('maior: paredes 1,00 × 1,00 com 2,88 m² de aberturas', () => {
    expect(calcular({ ...EXEMPLO, comprimentoParedes: '1,00', alturaParedes: '1,00' })).toEqual({
      situacao: 'aberturas_excedem',
      mensagem: MENSAGEM_ABERTURAS_EXCEDEM,
    });
  });

  it('igual: paredes 1,68 × 1,00 com porta 0,80 × 2,10 e janela de largura 0', () => {
    expect(
      calcular({ ...EXEMPLO, comprimentoParedes: '1,68', alturaParedes: '1,00', larguraJanela: '0' }).situacao,
    ).toBe('aberturas_excedem');
  });

  it('um pouco menor ainda tem resultado', () => {
    expect(
      calcular({ ...EXEMPLO, comprimentoParedes: '1,69', alturaParedes: '1,00', larguraJanela: '0' }).situacao,
    ).toBe('com_resultado');
  });
});
