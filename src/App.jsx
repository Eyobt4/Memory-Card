import { useState,useEffect } from 'react'
import './App.css'
import GameBoard from './components/GameBoard'
import { shuffleArray } from './utils/shuffle'
import Header from './components/Header'

function App() {

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [shuffleTick, setShuffleTick] = useState(0);
  const [difficulty, setDifficulty] = useState('easy');
  const [cards, setCards] = useState([]);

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
  
  console.log(cards)
  return (
    <>
      <div>
        <h1>Memory Card Game</h1>
        {
          !isLoading && !error &&

        <GameBoard cards={cards}/>
        }
        <Header/>

      </div>
    </>
  )
}

export default App
