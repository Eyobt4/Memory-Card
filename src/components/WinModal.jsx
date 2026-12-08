function WinModal({ currentScore, bestScore, onPlayAgain }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-title"
    >
      <div className="modal-card modal-card--win">
        <h2 id="win-title">You Won!</h2>
        <p>Every Pokémon in the deck was clicked once without a single repeat!</p>

        <div className="modal-scores">
          <span>
            Score: <strong>{currentScore}</strong>
          </span>
          <span>
            Best Score: <strong>{bestScore}</strong>
          </span>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-primary" onClick={onPlayAgain}>
            Play Again
          </button>
          
        </div>
      </div>
    </div>
  );
}

export default WinModal;