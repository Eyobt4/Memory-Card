 function GameCard({ card, onCardClick, shuffleTick }) {
  return (
    <button
      type="button"
      className="card"
      data-shuffle={shuffleTick}
      onClick={() => onCardClick(card.id)}
    >
      <img
        src={card.image}
        alt={card.name}
        className="card-image"
        loading="lazy"
      />
      <span className="card-name">{card.name}</span>
    </button>
  );
}
export default GameCard