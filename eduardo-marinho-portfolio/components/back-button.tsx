"use client"

import { ChevronLeft } from "lucide-react"

export function BackButton() {
  const handleBack = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={handleBack}
      className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors mb-8"
    >
      <ChevronLeft className="w-4 h-4" />
      Voltar
    </button>
  )
}
