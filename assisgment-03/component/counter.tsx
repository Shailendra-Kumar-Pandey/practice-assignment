"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-control" aria-label="Dashboard counter">
      <span className="counter-value" aria-live="polite">{count}</span>
      <button
        aria-label="Decrease counter"
        onClick={() => setCount((currentCount) => currentCount - 1)}
        type="button"
      >
        −
      </button>
      <button
        aria-label="Increase counter"
        onClick={() => setCount((currentCount) => currentCount + 1)}
        type="button"
      >
        +
      </button>
    </div>
  );
}