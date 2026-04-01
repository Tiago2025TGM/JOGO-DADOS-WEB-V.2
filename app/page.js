import JogoDados from '../components/JogoDados';

export default function Home() {
  return (
    <main className="page-shell">
      <section className="card">
        <header>
          <p className="eyebrow">Jogo de Dados</p>
          <h1>Jogo de Dados entre dois jogadores</h1>
          <p className="description">
            Dispute 5 rodadas. Cada vez um jogador lança os dados e o resultado da rodada é exibido na tela.
          </p>
        </header>

        <JogoDados />
      </section>
    </main>
  );
}
