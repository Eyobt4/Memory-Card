function GameOverModal({ currentScore, bestScore, onPlayAgain }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="gameover-title">
      <div className="modal modal--gameover">
        <h2 id="gameover-title">Game Over</h2>
        <p>You already clicked that Pokémon this round.</p>
        <div className="modal-stats">
          <span>Score: {currentScore}</span>
          <span>Best Score: {bestScore}</span>
        </div>
        <div className="modal-actions">
          <button type="button" className="primary-btn" onClick={onPlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameOverModal;