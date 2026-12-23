import { useEffect, useState } from "react";

// Lab 14: useState counter (never below 0) + useEffect side effect.
function Counter() {
  const [count, setCount] = useState(0);

  // useEffect runs after every render where count changed.
  useEffect(() => {
    document.title = `Count: ${count} — Student Portal`;
    return () => { document.title = "Student Portal — Lab 13 + 14"; };
  }, [count]);

  return (
    <section className="panel counter" aria-labelledby="counter-heading">
      <h2 id="counter-heading">Counter (useState + useEffect)</h2>
      <p className="counter-value" aria-live="polite">{count}</p>
      <div className="button-row">
        <button type="button" className="btn" onClick={() => setCount(count + 1)}>Increase</button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setCount((prev) => Math.max(0, prev - 1))}
          disabled={count === 0}
        >
          Decrease
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="hint">Count kabhi 0 se neeche nahi jata. Browser tab ka title bhi count ke sath badalta hai (useEffect).</p>
    </section>
  );
}

export default Counter;
