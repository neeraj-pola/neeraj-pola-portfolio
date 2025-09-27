"use client"

import { useEffect, useRef } from "react"

export function CircuitBoardBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    interface NeuralNode {
      x: number
      y: number
      layer: number
      type: "input" | "hidden" | "output"
      pulsePhase: number
      activation: number
    }

    interface Connection {
      from: NeuralNode
      to: NeuralNode
      weight: number
      pulseOffset: number
      direction: "forward" | "backward"
    }

    const nodes: NeuralNode[] = []
    const connections: Connection[] = []

    const layers = 6
    const nodesPerLayer = 4
    const layerSpacing = canvas.width / (layers + 1)

    // Create nodes in layers from left to right
    for (let layer = 0; layer < layers; layer++) {
      const layerX = layerSpacing * (layer + 1)
      const nodeSpacing = canvas.height / (nodesPerLayer + 1)

      for (let nodeIndex = 0; nodeIndex < nodesPerLayer; nodeIndex++) {
        if (Math.random() > 0.3) continue // Some randomness in node placement

        const nodeY = nodeSpacing * (nodeIndex + 1) + (Math.random() - 0.5) * 80

        let nodeType: "input" | "hidden" | "output"
        if (layer === 0) nodeType = "input"
        else if (layer === layers - 1) nodeType = "output"
        else nodeType = "hidden"

        const node: NeuralNode = {
          x: layerX + (Math.random() - 0.5) * 40,
          y: nodeY,
          layer,
          type: nodeType,
          pulsePhase: Math.random() * Math.PI * 2,
          activation: Math.random(),
        }

        nodes.push(node)
      }
    }

    nodes.forEach((node) => {
      // Forward connections (left to right)
      const nextLayerNodes = nodes.filter((n) => n.layer === node.layer + 1)
      nextLayerNodes.forEach((nextNode) => {
        if (Math.random() > 0.4) {
          // 60% connection probability
          connections.push({
            from: node,
            to: nextNode,
            weight: Math.random() * 2 - 1,
            pulseOffset: Math.random() * Math.PI * 2,
            direction: "forward",
          })
        }
      })

      // Backward connections (right to left) - for backpropagation
      const prevLayerNodes = nodes.filter((n) => n.layer === node.layer - 1)
      prevLayerNodes.forEach((prevNode) => {
        if (Math.random() > 0.7) {
          // 30% backward connection probability
          connections.push({
            from: node,
            to: prevNode,
            weight: Math.random() * 2 - 1,
            pulseOffset: Math.random() * Math.PI * 2 + Math.PI,
            direction: "backward",
          })
        }
      })
    })

    let time = 0

    const animate = () => {
      time += 0.01
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      connections.forEach((connection) => {
        const pulseValue = Math.sin(time * 0.8 + connection.pulseOffset)
        const isActive = pulseValue > 0.3

        if (isActive) {
          const intensity = (pulseValue + 1) / 2

          // Different colors for forward vs backward propagation
          if (connection.direction === "forward") {
            ctx.strokeStyle = `rgba(157, 178, 191, ${0.2 + intensity * 0.25})`
            ctx.shadowColor = "#9db2bf"
          } else {
            ctx.strokeStyle = `rgba(82, 109, 130, ${0.15 + intensity * 0.2})`
            ctx.shadowColor = "#526d82"
          }

          ctx.lineWidth = 1 + intensity * 1.5
          ctx.shadowBlur = 3 + intensity * 3
        } else {
          ctx.strokeStyle = "rgba(82, 109, 130, 0.08)"
          ctx.lineWidth = 0.5
          ctx.shadowBlur = 0
        }

        ctx.beginPath()
        ctx.moveTo(connection.from.x, connection.from.y)

        // Smooth curved connections for neural network aesthetic
        const midX = (connection.from.x + connection.to.x) / 2
        const midY = (connection.from.y + connection.to.y) / 2
        const controlOffset = (Math.random() - 0.5) * 30

        ctx.quadraticCurveTo(midX + controlOffset, midY + controlOffset, connection.to.x, connection.to.y)

        ctx.stroke()
        ctx.shadowBlur = 0

        if (isActive && Math.random() > 0.8) {
          const progress = (Math.sin(time * 1.2 + connection.pulseOffset) + 1) / 2
          const particleX = connection.from.x + (connection.to.x - connection.from.x) * progress
          const particleY = connection.from.y + (connection.to.y - connection.from.y) * progress

          ctx.fillStyle = connection.direction === "forward" ? "rgba(221, 230, 237, 0.5)" : "rgba(157, 178, 191, 0.4)"
          ctx.shadowColor = connection.direction === "forward" ? "#dde6ed" : "#9db2bf"
          ctx.shadowBlur = 4
          ctx.beginPath()
          ctx.arc(particleX, particleY, 2, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      })

      nodes.forEach((node) => {
        node.pulsePhase += 0.015
        const pulse = Math.sin(node.pulsePhase) * 0.4 + 0.7

        let color: string
        let size: number
        let glowColor: string

        switch (node.type) {
          case "input":
            color = `rgba(221, 230, 237, ${pulse * 0.5})`
            glowColor = "#dde6ed"
            size = 8
            break
          case "hidden":
            color = `rgba(157, 178, 191, ${pulse * 0.4})`
            glowColor = "#9db2bf"
            size = 6
            break
          case "output":
            color = `rgba(82, 109, 130, ${pulse * 0.5})`
            glowColor = "#526d82"
            size = 8
            break
        }

        // Outer glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size * 2.5)
        gradient.addColorStop(0, color)
        gradient.addColorStop(0.6, `${glowColor}30`)
        gradient.addColorStop(1, "transparent")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, size * 2.5, 0, Math.PI * 2)
        ctx.fill()

        // Core node
        ctx.fillStyle = color
        ctx.shadowColor = glowColor
        ctx.shadowBlur = 3 + pulse * 2
        ctx.beginPath()
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2)
        ctx.fill()

        ctx.shadowBlur = 0
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: 1,
        opacity: 0.4,
        background: "transparent",
      }}
    />
  )
}
