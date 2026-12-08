function Header({ currentScore, bestScore, totalCards }) {
  return (
    <header className="header">
      <div>
        <h1>Pokemon Memory Card</h1>
        <p className="subtitle">
          Click each Pokémon once without repeating.
        </p>
      </div>

      <div className="scores">
        <div className="score-box">
          <span>Score:</span>
          <strong>
            {currentScore} / {totalCards}
          </strong>
        </div>
        <div className="score-box">
          <span>Best Score:</span>
          <strong>{bestScore}</strong>
        </div>
      </div>
    </header>
  );
}

export default Header