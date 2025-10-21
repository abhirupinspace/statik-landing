"use client"

import type React from "react"
import { useState } from "react"
import { Menu, X } from "lucide-react"

interface Page {
  id: string
  label: string
  component: React.ComponentType
}

interface HeaderProps {
  currentPage: number
  setCurrentPage: (page: number) => void
  pages: Page[]
}

export default function Header({ currentPage, setCurrentPage, pages }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (index: number) => {
    setCurrentPage(index)
    setMobileMenuOpen(false)
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => setCurrentPage(0)} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full transition-transform duration-300 group-hover:scale-110">
            <img src="/logo.png" alt="Statik Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-white font-light text-base tracking-[0.15em] uppercase">Statik</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {pages.slice(1).map((page, index) => (
            <button
              key={page.id}
              onClick={() => handleNavClick(index + 1)}
              className={`text-sm font-light transition-all duration-200 ${
                currentPage === index + 1
                  ? "text-emerald-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {page.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick(0)}
            className="text-white text-sm font-light transition-colors duration-200 hover:text-emerald-400"
          >
            Home
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 bg-black/80 backdrop-blur-md">
          <div className="px-6 py-4 space-y-4">
            {pages.slice(1).map((page, index) => (
              <button
                key={page.id}
                onClick={() => handleNavClick(index + 1)}
                className={`block text-sm font-light transition-colors duration-200 ${
                  currentPage === index + 1
                    ? "text-emerald-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {page.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(0)}
              className="block text-white text-sm font-light"
            >
              Try Now
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
