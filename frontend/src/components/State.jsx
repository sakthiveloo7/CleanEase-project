// Small messages for "loading" and "error"
export const Loading = () => (
  <p className="loading" role="status">
    <span className="spinner" aria-hidden="true" /> Loading…
  </p>
);

export const ErrorBox = ({ message, onRetry }) => (
  <div className="alert" role="alert">
    <span>{message}</span>
    {onRetry && (
      <button className="btn btn-small btn-outline" onClick={onRetry}>
        Try again
      </button>
    )}
  </div>
);
