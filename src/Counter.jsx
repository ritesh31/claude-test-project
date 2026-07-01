import { useState } from 'react'
import './Counter.css'

const MIN = -10
const MAX = 10

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount((c) => Math.min(c + 1, MAX))
  const decrement = () => setCount((c) => Math.max(c - 1, MIN))
  const reset = () => setCount(0)
  const testFunction = () => console.log('Test function called');
  
  return (
    <>
      <div className="counter-container">
        <h2>Counter</h2>
        <p className="counter-value" data-testid="counter-value">
          {count}
        </p>
        <div className="counter-controls">
          <button onClick={decrement} disabled={count <= MIN} aria-label="Decrement">
            −
          </button>
          <button onClick={reset} aria-label="Reset">
            Reset
          </button>
          <button onClick={increment} disabled={count >= MAX} aria-label="Increment">
            +
          </button>
        </div>
        <p className="counter-bounds">
          Range: {MIN} to {MAX}
        </p>
      </div>
      <div className="counter-controls">
        <button onClick={() => testFunction()}>Test Function</button>
      </div>
    </>
  )
}

export default Counter
