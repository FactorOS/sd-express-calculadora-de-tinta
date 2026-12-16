// Estado em memória da calculadora (ADR2): nada é gravado no navegador (RN4).
import { useCallback, useState } from 'react';
import type { CodigoLinha, Demaos } from '../dominio/catalogo';
import type { EntradaCalculo } from '../dominio/calculo';
import { aceitaTextoMedida } from '../dominio/medidas';

export type CampoMedidaNome =
  | 'comprimentoParedes'
  | 'alturaParedes'
  | 'larguraPorta'
  | 'alturaPorta'
  | 'larguraJanela'
  | 'alturaJanela';

export type EstadoCalculadora = EntradaCalculo;

/** RN5: valores de abertura. Usados ao abrir e ao limpar (RN17). */
export const ESTADO_ABERTURA: Readonly<EstadoCalculadora> = Object.freeze({
  comprimentoParedes: '',
  alturaParedes: '',
  larguraPorta: '0,80',
  alturaPorta: '2,10',
  larguraJanela: '1,20',
  alturaJanela: '1,00',
  linha: 'fosco_sempre_limpo',
  demaos: 2,
});

export function useEstadoCalculadora() {
  const [estado, setEstado] = useState<EstadoCalculadora>(() => ({ ...ESTADO_ABERTURA }));

  /** Mudança recusada pelo filtro não muda o estado (ADR5, ADR7). */
  const mudarMedida = useCallback((campo: CampoMedidaNome, texto: string) => {
    if (!aceitaTextoMedida(texto)) return;
    setEstado((atual) => (atual[campo] === texto ? atual : { ...atual, [campo]: texto }));
  }, []);

  const escolherLinha = useCallback((linha: CodigoLinha) => {
    setEstado((atual) => ({ ...atual, linha }));
  }, []);

  const escolherDemaos = useCallback((demaos: Demaos) => {
    setEstado((atual) => ({ ...atual, demaos }));
  }, []);

  const limpar = useCallback(() => {
    setEstado({ ...ESTADO_ABERTURA });
  }, []);

  return { estado, mudarMedida, escolherLinha, escolherDemaos, limpar };
}
