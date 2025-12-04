import "./LoadingSpinner.css";

export function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner" role="status" aria-label="Loading">
        <div className="spinner-circle"></div>
      </div>
      <p className="loading-text">Loading tasks...</p>
    </div>
  );
}
