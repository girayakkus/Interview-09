import React, { useEffect, useState } from 'react'

function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 30 }}>
      <GrowingButton />
    </div>
  )
}

const GrowingButton = () => {
  const [size, setSize] = useState(100) // Başlangıç boyutu
  const [isGrowing, setIsGrowing] = useState(true) // Başta büyüyor
  const minSize = 100
  const maxSize = 200
  const step = 1

  useEffect(() => {
    const interval = setInterval(() => {
      setSize((preSize) => {
        const newSize = isGrowing ? preSize + step : preSize - step
        if (newSize >= maxSize) {
          return maxSize
        } else if (newSize <= minSize) {
          return minSize
        }
        return newSize
      })
    }, 10)

    return () => clearInterval(interval)
  }, [isGrowing])

  const toggleDirection = () => {
    setIsGrowing(!isGrowing)
  }

  return (
    <button
      onClick={toggleDirection}
      style={{
        width: size,
        height: size,
        transition: 'width 0.1s linear, height 0.1s linear',
        fontSize: 16,
        borderRadius: 10,
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      {isGrowing ? 'Küçült' : 'Büyüt'}
    </button>
  )
}

export default App
