import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ESTADO_ABERTURA, useEstadoCalculadora } from './useEstadoCalculadora';

describe('RN5: valores de abertura', () => {
  it('paredes vazias, porta 0,80 × 2,10, janela 1,20 × 1,00, Fosco Sempre Limpo e 2 demãos', () => {
    const { result } = renderHook(() => useEstadoCalculadora());
    expect(result.current.estado).toEqual({
      comprimentoParedes: '',
      alturaParedes: '',
      larguraPorta: '0,80',
      alturaPorta: '2,10',
      larguraJanela: '1,20',
      alturaJanela: '1,00',
      linha: 'fosco_sempre_limpo',
      demaos: 2,
    });
  });
});

describe('RN17: Limpar volta ao estado de abertura', () => {
  it('com quaisquer valores, Limpar reaplica os valores de abertura', () => {
    const { result } = renderHook(() => useEstadoCalculadora());
    act(() => {
      result.current.mudarMedida('comprimentoParedes', '14,00');
      result.current.mudarMedida('alturaParedes', '2,70');
      result.current.mudarMedida('larguraPorta', '1,00');
      result.current.mudarMedida('alturaJanela', '');
      result.current.escolherLinha('toque_fosco_completo');
      result.current.escolherDemaos(3);
    });
    act(() => result.current.limpar());
    expect(result.current.estado).toEqual(ESTADO_ABERTURA);
  });
});

describe('ADR5/ADR7: mudança recusada não muda o estado', () => {
  it('texto fora do filtro é ignorado', () => {
    const { result } = renderHook(() => useEstadoCalculadora());
    act(() => result.current.mudarMedida('comprimentoParedes', '12'));
    act(() => result.current.mudarMedida('comprimentoParedes', '12a'));
    act(() => result.current.mudarMedida('comprimentoParedes', '123'));
    expect(result.current.estado.comprimentoParedes).toBe('12');
  });
});
