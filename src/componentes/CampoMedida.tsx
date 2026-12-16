import type { ChangeEvent } from 'react';
import { aceitaTextoMedida } from '../dominio/medidas';

interface Props {
  id: string;
  rotulo: string;
  valor: string;
  ajuda?: string;
  onMudar: (texto: string) => void;
}

/** Campo de medida em metros: só dígitos e uma vírgula, de 0 a 99,99, até 2 casas (RN2, RN3, ADR5). */
export function CampoMedida({ id, rotulo, valor, ajuda, onMudar }: Props) {
  function aoMudar(evento: ChangeEvent<HTMLInputElement>) {
    const texto = evento.target.value;
    // Recusada: o campo fica exatamente como estava (o valor controlado não muda).
    if (aceitaTextoMedida(texto)) onMudar(texto);
  }

  return (
    <div className="campo">
      <label className="campo__rotulo" htmlFor={id}>
        {rotulo}
      </label>
      <div className="campo__caixa">
        <input
          id={id}
          name={id}
          className="campo__entrada"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          placeholder={ajuda}
          value={valor}
          onChange={aoMudar}
        />
        <span className="campo__unidade" aria-hidden="true">
          m
        </span>
      </div>
    </div>
  );
}
