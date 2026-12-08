import GameCard from "./GameCard";


function GameBoard({ cards = [], onCardClick }) {
  return (
    <main className="game-board" aria-label="Memory cards">
      {cards.map((card) => (
        <GameCard
          key={card.id}
          card={card}
          onCardClick={onCardClick}
          
        />
))}
    </main>
  );
}

export default GameBoard