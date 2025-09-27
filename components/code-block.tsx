"use client"

import { useState } from "react"

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
}

export function CodeBlock({ code, language = "python", title }: CodeBlockProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="code-block p-4 font-mono text-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {title && (
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-border">
          <span className="text-primary text-xs">
            {"// "}
            {title}
          </span>
          <span className="text-muted-foreground text-xs">{language}</span>
        </div>
      )}
      <pre className={`text-code-text ${isHovered ? "code-type" : ""}`}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
