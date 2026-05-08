import { useState, useEffect } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  useEffect(() => {

    document.title = `Count: ${count}`;

  }, [count]);

  return (
    <div className="card">

      <h2>Counter using useState & useEffect</h2>

      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>

    </div>
  );
}

export default Counter;