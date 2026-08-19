import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>Counter</h1>
      <div className="row">
        <button onClick={() => setCount(count - 1)}>−</button>
        <span className="count">{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <button className="reset" onClick={() => setCount(0)}>reset</button>
    </div>
  )
}
