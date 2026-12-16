/**
 * Cabeçalho, navegação e caminho só visuais (ADR8): sem link, botão, ação nem foco.
 */
export function Cabecalho() {
  return (
    <>
      <header className="cabecalho">
        <div className="cabecalho__faixa">
          <div className="logo" aria-label="Suvinil">
            <span className="logo__simbolo" aria-hidden="true" />
            <span className="logo__nome">Suvinil</span>
          </div>
          <span className="cabecalho__contato">Fale com a gente</span>
        </div>
      </header>
      <nav className="navegacao" aria-label="Navegação do site">
        <div className="navegacao__itens">
          <span className="navegacao__item">Produtos</span>
          <span className="navegacao__item">Cores</span>
          <span className="navegacao__item">Ideias de pintura</span>
          <span className="navegacao__item navegacao__item--ativo" aria-current="page">
            Calculadora de tinta
          </span>
        </div>
      </nav>
    </>
  );
}

export function AberturaPagina() {
  return (
    <div className="abertura">
      <p className="abertura__caminho">Início / Calculadora de tinta</p>
      <h1 className="abertura__titulo">Quanto de tinta este cômodo precisa?</h1>
      <p className="abertura__apoio">
        Informe as paredes, a porta e a janela do cômodo. A calculadora mostra a área, os litros, os galões e o
        custo.
      </p>
    </div>
  );
}
