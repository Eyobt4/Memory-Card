import GameCard from "./GameCard";


function GameBoard({ cards = [] }) {
  return (
    <main className="game-board" aria-label="Memory cards">
      {cards.map((card) => (
        <GameCard
          key={card.id}
          card={card}
          
        />
))}
    </main>
  );
}

export default GameBoard