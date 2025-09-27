"use client"

import { useEffect, useState } from "react"

export function NeuralLoading() {
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsComplete(true)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  if (isComplete) return null

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
      <div className="text-center">
        {/* Neural Network Visualization */}
        <div className="relative w-64 h-32 mb-8">
          {/* Input Layer */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-4">
            {[0, 1, 2].map((i) => (
              <div
                key={`input-${i}`}
                className="w-3 h-3 rounded-full bg-primary neural-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>

          {/* Hidden Layer */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={`hidden-${i}`}
                className="w-3 h-3 rounded-full bg-accent neural-pulse"
                style={{ animationDelay: `${i * 0.15 + 0.5}s` }}
              />
            ))}
          </div>

          {/* Output Layer */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-6">
            {[0, 1].map((i) => (
              <div
                key={`output-${i}`}
                className="w-3 h-3 rounded-full bg-primary neural-pulse"
                style={{ animationDelay: `${i * 0.3 + 1}s` }}
              />
            ))}
          </div>

          {/* Connection Lines */}
          {[0, 1, 2].map((i) => (
            <div key={`conn-${i}`}>
              <div
                className="neural-connection"
                style={{
                  top: `${25 + i * 16.67}%`,
                  left: "12px",
                  width: "112px",
                  animationDelay: `${i * 0.2 + 0.3}s`,
                }}
              />
              <div
                className="neural-connection"
                style={{
                  top: `${37.5 + i * 25}%`,
                  left: "140px",
                  width: "112px",
                  animationDelay: `${i * 0.2 + 0.8}s`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <div className="text-primary font-mono text-lg">
            <span className="code-type">{"> initializing_neural_network..."}</span>
          </div>
          <div className="w-64 h-1 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-100 ease-out glow-effect"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-muted-foreground text-sm font-mono">{progress}% complete</div>
        </div>
      </div>
    </div>
  )
}
