import { useState, useEffect } from 'react'
import './App.css'
import Mountains from './components/Mountains'
import Hills from './components/Hills'
import Trees from './components/Trees'

function App() {
  // Track the scroll position to create parallax effect
  const [scrollY, setScrollY] = useState(0)

  // useEffect runs after the component mounts
  // We're setting up a scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    // Add the scroll event listener
    window.addEventListener('scroll', handleScroll)

    // Cleanup: remove the listener when component unmounts
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="parallax-container">
      {/* Hero Section with Parallax Layers */}
      <section className="hero">
        <h1 className="hero-title">Parallax Scrolling</h1>
        <p className="hero-subtitle">Scroll down to see the magic ✨</p>
      </section>

      {/* Background Layer - Moves slowest (0.2x speed) */}
      <div
        className="parallax-layer layer-back"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <Mountains />
      </div>

      {/* Middle Layer - Moves medium speed (0.5x speed) */}
      <div
        className="parallax-layer layer-middle"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <Hills />
      </div>

      {/* Front Layer - Moves fastest (0.8x speed) */}
      <div
        className="parallax-layer layer-front"
        style={{ transform: `translateY(${scrollY * 0.8}px)` }}
      >
        <Trees />
      </div>

      {/* Content Section */}
      <section className="content-section">
        <div className="content-card">
          <h2>How It Works</h2>
          <p>Each layer moves at a different speed as you scroll:</p>
          <ul>
            <li><strong>Back Layer (Mountains):</strong> 0.2x scroll speed - slowest</li>
            <li><strong>Middle Layer (Hills):</strong> 0.5x scroll speed - medium</li>
            <li><strong>Front Layer (Trees):</strong> 0.8x scroll speed - fastest</li>
          </ul>
          <p className="scroll-value">Current scroll: {Math.round(scrollY)}px</p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-card">
          <h2>The Math Behind It</h2>
          <p>
            The parallax effect uses <code>transform: translateY()</code> with
            different multipliers for each layer.
          </p>
          <p>
            Slower layers (smaller multipliers) appear farther away, creating
            depth and a 3D-like effect!
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-card">
          <h2>Keep Scrolling!</h2>
          <p>Notice how the layers create a sense of depth as you scroll up and down.</p>
          <p>This technique is commonly used in modern web design and games.</p>
        </div>
      </section>
    </div>
  )
}

export default App
