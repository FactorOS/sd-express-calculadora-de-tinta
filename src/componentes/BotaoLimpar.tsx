interface Props {
  onLimpar: () => void;
}

/** Volta a tela ao estado de abertura (RN17). */
export function BotaoLimpar({ onLimpar }: Props) {
  return (
    <div className="limpar">
      <button type="button" className="limpar__botao" onClick={onLimpar}>
        LIMPAR
      </button>
    </div>
  );
}
