import { useState,useEffect } from 'react'
import './styles/App.css'
import GameBoard from './components/GameBoard'
import { shuffleArray } from './utils/shuffle'
import Header from './components/Header'
import DifficultySelector from './components/DifficultySelector'
import GameOverModal from './components/GameOverModal'
import WinModal from './components/WinModal'
import LoadingSpinner from './components/LoadingSpinner'

function App() {

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [shuffleTick, setShuffleTick] = useState(0);
  const [difficulty, setDifficulty] = useState('easy');
  const [cards, setCards] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);
  const [status, setStatus] = useState('playing');
  const [bestScore, setBestScore] = useState(() => {
  const saved = localStorage.getItem('memory-card-best-score');
  const parsed = Number(saved);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
});

  function pickUniqueRandomIds(count, maxId = 151) {
  const pool = Array.from({ length: maxId }, (_, idx) => idx + 1);
  return shuffleArray(pool).slice(0, count);
}
  const DIFFICULTY_COUNTS = {
    easy: 8,
    medium: 12,
    hard: 20,
  };
    
  const cardCount = DIFFICULTY_COUNTS[difficulty];
  const currentScore = clickedIds.length;

  useEffect(() => {
  localStorage.setItem('memory-card-best-score', String(bestScore));
  }, [bestScore]);

  useEffect(()=>{
    let ignore = false;

    const controller = new AbortController();

    
    async function loadDeck() 
    {
      setIsLoading(true);
      setError(null);

      try {
        const ids = pickUniqueRandomIds(cardCount, 151);
        const responses = await Promise.all(
          ids.map((id) =>
            fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
              signal: controller.signal,
            })
          )
        );

        for (const res of responses) {
          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }
        }

        const data = await Promise.all(responses.map((res) => res.json()));
        const formatted = data.map((pokemon) => ({
          id: pokemon.id,
          name: pokemon.name,
          image:
            pokemon.sprites.other['official-artwork'].front_default ||
            pokemon.sprites.front_default,
        }));

        if (!ignore) {
          setCards(shuffleArray(formatted));

        }
      }
       catch (err) {
        if (!ignore && err.name !== 'AbortError') {
          setError('Failed to load Pokemon cards');
          console.log(`the error is ${err}`)
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }}
      loadDeck();
    return () => {
      ignore = true;
      controller.abort();
    };
    
  },[cardCount])

  function handleCardClick(id) {
    if (status !== 'playing' || isLoading) return;

    if (clickedIds.includes(id)) {
      setStatus('gameover');
      return;
    }

    const nextClicked = [...clickedIds, id];
    setClickedIds(nextClicked);

    if (nextClicked.length > bestScore) {
      setBestScore(nextClicked.length);
    }

    setCards((prevCards) => shuffleArray(prevCards));
    setShuffleTick((prev) => prev + 1);

    if (nextClicked.length === cards.length) {
      setStatus('win');
    }
  }

  function handleDifficultyChange(nextDifficulty) {
  if (nextDifficulty === difficulty) return;
  setDifficulty(nextDifficulty);
  setClickedIds([]);
  setStatus('playing');
}

  function handlePlayAgain() {
    setClickedIds([]);
    setStatus('playing');
    setCards((prevCards) => shuffleArray(prevCards));
    setShuffleTick((prev) => prev + 1);
  }


  
  console.log(cards)
  return (
    <>
      <div>
        <Header currentScore={currentScore} bestScore={bestScore} totalCards={cards.length}/>
        <DifficultySelector difficulty={difficulty} onSelectDifficulty={handleDifficultyChange} disabled={isLoading}/>
        {status === 'gameover' && (
      <GameOverModal
        currentScore={currentScore}
        bestScore={bestScore}
        onPlayAgain={handlePlayAgain}
      />
      
      )}

      {status === 'win' && (
        <WinModal
          currentScore={currentScore}
          bestScore={bestScore}
          onPlayAgain={handlePlayAgain}
        />
      )}
      {isLoading && <LoadingSpinner label="Fetching Pokémon..." />}

      {!isLoading && error && (
        <div className="error-state">
          <p>{error}</p>
        </div>
      )}

      {!isLoading && !error && (
        <GameBoard
          cards={cards}
          onCardClick={handleCardClick}
          shuffleTick={shuffleTick}
        />
      )}
        {
          !isLoading && !error &&

        <GameBoard cards={cards} onCardClick={handleCardClick}/>
        }

      </div>
    </>
  )
}

export default App
