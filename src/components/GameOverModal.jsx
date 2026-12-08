function GameOverModal({ currentScore, bestScore, onPlayAgain  }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-title"
    >
      <div className="modal-card modal-card--gameover">
        <h2 id="gameover-title">Game Over</h2>
        <p>You clicked a Pokémon you had already picked this round.</p>

        <div className="modal-scores">
          <span>
            Final Score: <strong>{currentScore}</strong>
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

export default GameOverModal;