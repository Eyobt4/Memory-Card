const DIFFICULTIES = [
  { id: 'easy', label: 'Easy', count: 8 },
  { id: 'medium', label: 'Medium', count: 12 },
  { id: 'hard', label: 'Hard', count: 20 },
];

function DifficultySelector({ difficulty, onSelectDifficulty, disabled = false }) {
  return (
    <div className="difficulty-selector" role="group" aria-label="Difficulty">
      {DIFFICULTIES.map(({ id, label, count }) => {
        const isActive = difficulty === id;
        return (
          <button
            key={id}
            type="button"
            className={`difficulty-btn ${isActive ? 'active' : ''}`}
            aria-pressed={isActive}
            disabled={disabled}
            onClick={() => onSelectDifficulty(id)}
          >
            {label} ({count})
          </button>
        );
      })}
    </div>
  );
}

export default DifficultySelector;