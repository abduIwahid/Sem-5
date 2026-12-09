// Lab Task 3: one reusable status component for loading / error / info
// messages, so every page shows them with the same styling.
//   <Status state="loading" />
//   <Status state="error" message="Could not load products." />
//   <Status state="info" message="No products yet." />
function Status({ state, message }) {
  if (state === 'loading') {
    return (
      <div className="status status-loading" role="status">
        <span className="spinner" aria-hidden="true"></span>
        <span>{message || 'Loading...'}</span>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="status status-error" role="alert">
        <span>{message || 'Something went wrong.'}</span>
      </div>
    );
  }

  return (
    <div className="status status-info">
      <span>{message}</span>
    </div>
  );
}

export default Status;
