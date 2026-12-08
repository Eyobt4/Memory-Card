function LoadingSpinner({ label = 'Loading Pokémon...' }) {
  return (
    <div className="status-container" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export default LoadingSpinner;