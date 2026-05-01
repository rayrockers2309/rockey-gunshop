"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Menu,
  X,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggleButton2 } from "./theme-toggle-buttons"

// Animation variants
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function Navbara() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <>
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${scrollY > 50 ? "shadow-md" : ""}`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="size-10 rounded-3xl bg-primary flex items-center justify-center"
                >
                  <Sparkles className="size-5 text-primary-foreground" />
                </motion.div>
                <span className="font-bold text-xl">Nozomu Cake</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="#clients" className="text-sm font-medium transition-colors hover:text-primary">
                Home
              </Link>
              <Link href="#services" className="text-sm font-medium transition-colors hover:text-primary">
                Our Missions
              </Link>
              <Link href="#work" className="text-sm font-medium transition-colors hover:text-primary">
                Products
              </Link>
              <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">
                About
              </Link>
              <Link href="#contact" className="text-sm font-medium transition-colors hover:text-primary">
                Contact
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-3">
              <ThemeToggleButton2 className="p-2" />
              <Button variant="outline" size="sm" className="rounded-3xl">
                Log In
              </Button>
              <Button size="sm" className="rounded-3xl">
                Pesan Sekarang
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="flex md:hidden p-2" 
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background md:hidden"
        >
          <div className="w-full max-w-7xl mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center space-x-3">
                <div className="size-10 rounded-3xl bg-primary flex items-center justify-center">
                  <Sparkles className="size-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">Nozomu Cake</span>
              </Link>
              <button onClick={toggleMenu} className="p-2" aria-label="Close menu">
                <X className="size-6" />
              </button>
            </div>
          </div>

          <motion.nav
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="w-full max-w-7xl mx-auto px-4 grid gap-3 pb-8 pt-6"
          >
            {["Services", "Work", "About", "Clients", "Contact"].map((item, index) => (
              <motion.div key={index} variants={itemFadeIn}>
                <Link
                  href={`#${item.toLowerCase()}`}
                  className="flex items-center justify-between rounded-3xl px-4 py-3 text-lg font-medium hover:bg-accent transition-colors"
                  onClick={toggleMenu}
                >
                  {item}
                  <ChevronRight className="size-4" />
                </Link>
              </motion.div>
            ))}
            
            <motion.div variants={itemFadeIn} className="flex flex-col gap-4 pt-4">
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-sm font-medium">Theme:</span>
                <ThemeToggleButton2 className="ml-auto" />
              </div>
            </motion.div>
            
            <motion.div variants={itemFadeIn} className="flex flex-col gap-3 pt-4">
              <Button variant="outline" className="w-full rounded-3xl h-12">
                Log In
              </Button>
              <Button className="w-full rounded-3xl h-12">
                Get Started
              </Button>
            </motion.div>
          </motion.nav>
        </motion.div>
      )}
    </>
  )
}
