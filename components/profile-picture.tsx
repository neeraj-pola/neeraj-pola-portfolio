"use client"

import { useState } from "react"
import { User } from "lucide-react"

export function ProfilePicture() {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="relative group">
      <div className="w-32 h-32 rounded-full border-2 border-cyan-500/50 p-1 glow-effect">
        <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
          {!imageError ? (
            <img
              src="/neeraj.jpg"
              alt="Alex Chen - AI Engineer"
              className="w-full h-full object-cover rounded-full"
              onError={() => setImageError(true)}
            />
          ) : (
            <User className="w-16 h-16 text-cyan-400" />
          )}
        </div>
      </div>

      {/* Neural pulse ring */}
      <div className="absolute inset-0 rounded-full border border-cyan-400/30 neural-pulse"></div>
      <div
        className="absolute inset-2 rounded-full border border-cyan-400/20 neural-pulse"
        style={{ animationDelay: "0.5s" }}
      ></div>
    </div>
  )
}
