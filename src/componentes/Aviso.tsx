interface Props {
  mensagem: string;
}

/** Mensagem da RN13 ou da RN14, no lugar dos valores do painel (ADR7). */
export function Aviso({ mensagem }: Props) {
  return (
    <p className="aviso" role="status" data-testid="aviso">
      {mensagem}
    </p>
  );
}
