"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, GraduationCap } from "lucide-react"
import { motion } from "framer-motion"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Departments", href: "#departments" },
    { label: "Courses", href: "#courses" },
    { label: "Faculty", href: "#faculty" },
    { label: "Events", href: "#events" },
    { label: "Contact", href: "#contact" },
  ]

  const handleLogin = () => {
    router.push("/login")
  }

  const handleMenuClick = (href: string) => {
    setIsOpen(false)
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      element?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-lg border-b border-blue-700"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Logo and Brand */}
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-md">
              <GraduationCap className="w-6 h-6 text-blue-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Annamacharya University</h1>
              <p className="text-xs text-blue-200">University Management Portal</p>
            </div>
          </motion.div>

          {/* Center: Menu (Desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => handleMenuClick(item.href)}
                className="text-blue-100 hover:text-white font-medium text-sm transition-colors relative group"
                whileHover={{ y: -2 }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* Right: Login Button and Mobile Menu */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogin}
              className="hidden md:flex items-center px-6 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-semibold hover:shadow-lg transition-shadow"
            >
              Login
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white hover:text-yellow-400 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-4 pt-4 border-t border-blue-700 space-y-3"
          >
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleMenuClick(item.href)}
                className="block text-blue-100 hover:text-white font-medium py-2 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Button
              onClick={handleLogin}
              className="w-full mt-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-900 font-semibold hover:shadow-lg"
            >
              Login
            </Button>
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}
