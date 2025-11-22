'use client'
import { useState } from 'react'
import { Search, ShoppingCart, User, Menu, X, BookOpen } from 'lucide-react'
import SearchBar from './SearchBar'
import AuthModal from './AuthModal'
import CartSidebar from './CartSidebar'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-gray-500" />
              <span className="text-xl font-bold text-gray-900">eBookStore</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              
              <a href="/books" className="text-gray-700 hover:text-gray-900 font-medium">Browse</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Categories</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Bestsellers</a>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <SearchBar />
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-gray-700 hover:text-gray-900 relative"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-gray-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="p-2 text-gray-700 hover:text-gray-900"
              >
                <User className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4">
                <SearchBar />
                
                <a href="/books" className="text-gray-700 hover:text-gray-900 font-medium">Browse</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Categories</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Bestsellers</a>
                <div className="flex space-x-4 pt-4">
                  <button 
                    onClick={() => setIsCartOpen(true)}
                    className="flex items-center space-x-2 text-gray-700"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Cart (3)</span>
                  </button>
                  <button 
                    onClick={() => setIsAuthOpen(true)}
                    className="flex items-center space-x-2 text-gray-700"
                  >
                    <User className="h-5 w-5" />
                    <span>Account</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}