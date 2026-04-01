'use client';

import { useMemo, useState } from 'react';
import Dado from './Dado';

const TOTAL_ROUNDS = 5;
const DEFAULT_DICE = [1, 1];

function randomDice() {
  return Math.floor(Math.random() * 6) + 1;
}

export default function JogoDados() {
  const [currentRound, setCurrentRound] = useState(1);
  const [player1Dice, setPlayer1Dice] = useState(DEFAULT_DICE);
  const [player2Dice, setPlayer2Dice] = useState(DEFAULT_DICE);
  const [turn, setTurn] = useState('player1');
  const [player1Rolled, setPlayer1Rolled] = useState(false);
  const [player2Rolled, setPlayer2Rolled] = useState(false);
  const [roundResult, setRoundResult] = useState('Aguardando o lançamento do Jogador 1');
  const [score, setScore] = useState({ player1: 0, player2: 0, ties: 0 });
  const [history, setHistory] = useState([]);
  const [matchResult, setMatchResult] = useState('');

  const player1Sum = useMemo(() => player1Dice[0] + player1Dice[1], [player1Dice]);
  const player2Sum = useMemo(() => player2Dice[0] + player2Dice[1], [player2Dice]);
  const isFinished = matchResult !== '';

  const canRollPlayer1 = !isFinished && turn === 'player1';
  const canRollPlayer2 = !isFinished && turn === 'player2';

  const rollPlayer1 = () => {
    if (!canRollPlayer1) return;

    const nextDice = [randomDice(), randomDice()];
    setPlayer1Dice(nextDice);
    setPlayer1Rolled(true);
    setTurn('player2');
    setRoundResult('Agora é a vez do Jogador 2');
  };

  const rollPlayer2 = () => {
    if (!canRollPlayer2) return;

    const nextDice = [randomDice(), randomDice()];
    setPlayer2Dice(nextDice);
    setPlayer2Rolled(true);
    evaluateRound(nextDice);
  };

  const evaluateRound = (nextPlayer2Dice) => {
    const p1Sum = player1Sum;
    const p2Sum = nextPlayer2Dice[0] + nextPlayer2Dice[1];
    let roundLabel = '';
    const nextScore = { ...score };

    if (p1Sum > p2Sum) {
      roundLabel = 'Ganhou';
      nextScore.player1 += 1;
    } else if (p2Sum > p1Sum) {
      roundLabel = 'Perdeu';
      nextScore.player2 += 1;
    } else {
      roundLabel = 'Empatou';
      nextScore.ties += 1;
    }

    const newHistory = [
      ...history,
      {
        round: currentRound,
        player1Dice,
        player2Dice: nextPlayer2Dice,
        player1Sum: p1Sum,
        player2Sum: p2Sum,
        result: roundLabel,
      },
    ];

    setScore(nextScore);
    setHistory(newHistory);
    setRoundResult(`Rodada ${currentRound}: ${roundLabel}`);

    if (currentRound >= TOTAL_ROUNDS) {
      finalizeMatch(nextScore);
      return;
    }

    setCurrentRound(currentRound + 1);
    setTurn('player1');
    setPlayer1Rolled(false);
    setPlayer2Rolled(false);
  };

  const finalizeMatch = (finalScore) => {
    let resultText = '';

    if (finalScore.player1 > finalScore.player2) {
      resultText = 'Jogador 1 venceu a partida!';
    } else if (finalScore.player2 > finalScore.player1) {
      resultText = 'Jogador 2 venceu a partida!';
    } else {
      resultText = 'A partida terminou empatada!';
    }

    setMatchResult(resultText);
    setTurn('');
  };

  const resetGame = () => {
    setCurrentRound(1);
    setPlayer1Dice(DEFAULT_DICE);
    setPlayer2Dice(DEFAULT_DICE);
    setTurn('player1');
    setPlayer1Rolled(false);
    setPlayer2Rolled(false);
    setRoundResult('Aguardando o lançamento do Jogador 1');
    setScore({ player1: 0, player2: 0, ties: 0 });
    setHistory([]);
    setMatchResult('');
  };

  return (
    <>
      <section className="scoreboard">
        <div>
          <span>Rodada atual</span>
          <strong>{isFinished ? 'Finalizado' : `${currentRound} / ${TOTAL_ROUNDS}`}</strong>
        </div>
        <div>
          <span>Placar</span>
          <strong>{`1: ${score.player1} • 2: ${score.player2} • Empates: ${score.ties}`}</strong>
        </div>
      </section>

      <section className="game-grid">
        <article className="player-card">
          <h2>Jogador 1</h2>
          <div className="dice-row">
            <Dado valor={player1Dice[0]} />
            <Dado valor={player1Dice[1]} />
          </div>
          <p className="player-sum">Soma: {player1Sum}</p>
          <button type="button" className="primary" onClick={rollPlayer1} disabled={!canRollPlayer1}>
            Jogar Jogador 1
          </button>
        </article>

        <article className="player-card">
          <h2>Jogador 2</h2>
          <div className="dice-row">
            <Dado valor={player2Dice[0]} />
            <Dado valor={player2Dice[1]} />
          </div>
          <p className="player-sum">Soma: {player2Sum}</p>
          <button type="button" className="primary" onClick={rollPlayer2} disabled={!canRollPlayer2}>
            Jogar Jogador 2
          </button>
        </article>
      </section>

      <section className="result-panel">
        <div>
          <span>Resultado da rodada</span>
          <strong>{roundResult}</strong>
        </div>

        {isFinished ? (
          <div className="match-result">
            <span>Resultado final</span>
            <strong>{matchResult}</strong>
            <button type="button" className="secondary" onClick={resetGame}>
              Jogar Novamente
            </button>
          </div>
        ) : (
          <div className="hint">
            <span>{turn === 'player1' ? 'Aguardando Jogador 1' : 'Aguardando Jogador 2'}</span>
          </div>
        )}
      </section>

      <section className="history-card">
        <h2>Histórico de rodadas</h2>
        {history.length === 0 ? (
          <p>Nenhuma rodada finalizada ainda.</p>
        ) : (
          <ul>
            {history.map((item) => (
              <li key={item.round}>
                <div>
                  <strong>Rodada {item.round}</strong>
                </div>
                <div>
                  Jogador 1: {item.player1Dice[0]} + {item.player1Dice[1]} = {item.player1Sum}
                </div>
                <div>
                  Jogador 2: {item.player2Dice[0]} + {item.player2Dice[1]} = {item.player2Sum}
                </div>
                <div className="round-tag">{item.result}</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
