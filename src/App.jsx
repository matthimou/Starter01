import { useState } from 'react'
import './App.css'

function App() {
  // useState is a React Hook that lets you add state to your component
  // count is the current value, setCount is the function to update it
  const [count, setCount] = useState(0)

  // This function will run when the button is clicked
  const handleClick = () => {
    setCount(count + 1)
  }

  return (
    <div className="App">
      <h1>Welcome to React!</h1>
      <p>This is your starter project. Start building here!</p>

      <div className="card">
        <button onClick={handleClick}>
          Clicked {count} times
        </button>
        <p>Try clicking the button above</p>
      </div>

      <div className="tips">
        <h2>Quick Tips:</h2>
        <ul>
          <li>Edit this file (src/App.jsx) to see changes instantly</li>
          <li>Create new components in the src/components folder</li>
          <li>Check out the README.md for helpful commands</li>
        </ul>
      </div>
    </div>
  )
}

export default App
