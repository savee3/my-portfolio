"use client"

import { useEffect, useState } from "react"

interface TypeAnimationProps {
  sequence: (string | number)[]
  repeat?: number
}

export function TypeAnimation({ sequence, repeat = 1 }: TypeAnimationProps) {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (repeat === Number.POSITIVE_INFINITY || currentIndex / 2 < repeat) {
      const stringIndex = Math.floor(currentIndex / 2) % (sequence.length / 2)
      const currentString = sequence[stringIndex * 2] as string
      const delay = sequence[stringIndex * 2 + 1] as number

      const timeout = setTimeout(
        () => {
          if (!isDeleting) {
            if (displayText.length < currentString.length) {
              setDisplayText(currentString.slice(0, displayText.length + 1))
            } else {
              setTimeout(() => setIsDeleting(true), delay)
            }
          } else {
            if (displayText.length > 0) {
              setDisplayText(displayText.slice(0, -1))
            } else {
              setIsDeleting(false)
              setCurrentIndex((prev) => prev + 1)
            }
          }
        },
        isDeleting ? 50 : 100,
      )

      return () => clearTimeout(timeout)
    }
  }, [displayText, currentIndex, isDeleting, sequence, repeat])

  return (
    <span>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
