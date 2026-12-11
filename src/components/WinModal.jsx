function WinModal({ currentScore, bestScore, onPlayAgain }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="win-title">
      <div className="modal modal--win">
        <h2 id="win-title">You Won!</h2>
        <p>You clicked every Pokémon without repeating a single one.</p>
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

export default WinModal;