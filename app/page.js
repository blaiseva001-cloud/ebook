'use client'
import { useState } from 'react'
import { 
  BookOpen, Search, ShoppingCart, User, Menu, X, Star, Heart, 
  Download, Users, Clock, TrendingUp, Filter, Grid, List,
  Trash2, Plus, Minus, ArrowRight, Mail, Lock, Smartphone
} from 'lucide-react'

// Mock data
const featuredBooks = [
  {
    id: 1,
    title: "The Complete Node.js Guide",
    author: "Alex Johnson",
    price: 24.99,
    discount: 15,
    rating: 4.8,
    reviews: 1247,
    category: "Technology",
    description: "Master Node.js with this comprehensive guide covering everything from basics to advanced concepts."
  },
  {
    id: 2,
    title: "React Mastery",
    author: "Sarah Chen",
    price: 29.99,
    discount: 20,
    rating: 4.9,
    reviews: 892,
    category: "Programming",
    description: "Become a React expert with hands-on projects and real-world applications."
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    author: "Mike Thompson",
    price: 19.99,
    discount: 10,
    rating: 4.7,
    reviews: 1563,
    category: "Programming",
    description: "Learn JavaScript fundamentals and modern ES6+ features."
  },
  {
    id: 4,
    title: "Cloud Architecture",
    author: "Emma Davis",
    price: 34.99,
    discount: 25,
    rating: 4.6,
    reviews: 734,
    category: "Technology",
    description: "Design and deploy scalable cloud infrastructure like a pro."
  },
  {
    id: 5,
    title: "Python for Data Science",
    author: "David Kim",
    price: 27.99,
    discount: 15,
    rating: 4.8,
    reviews: 956,
    category: "Data Science",
    description: "Data analysis and machine learning with Python."
  },
  {
    id: 6,
    title: "Mobile App Development",
    author: "Lisa Wang",
    price: 31.99,
    discount: 20,
    rating: 4.5,
    reviews: 623,
    category: "Mobile",
    description: "Build cross-platform mobile applications."
  },
  {
    id: 7,
    title: "Web Security Fundamentals",
    author: "Robert Brown",
    price: 22.99,
    discount: 10,
    rating: 4.7,
    reviews: 487,
    category: "Security",
    description: "Protect your web applications from modern threats."
  },
  {
    id: 8,
    title: "DevOps Handbook",
    author: "Maria Garcia",
    price: 26.99,
    discount: 15,
    rating: 4.4,
    reviews: 312,
    category: "DevOps",
    description: "Streamline your development and deployment processes."
  }
]

const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'programming', name: 'Programming' },
  { id: 'technology', name: 'Technology' },
  { id: 'business', name: 'Business' },
  { id: 'data science', name: 'Data Science' },
  { id: 'mobile', name: 'Mobile' },
  { id: 'security', name: 'Security' },
  { id: 'devops', name: 'DevOps' }
]

const stats = [
  { icon: Download, value: "50K+", label: "Downloads" },
  { icon: Users, value: "25K+", label: "Happy Readers" },
  { icon: Star, value: "4.8/5", label: "Average Rating" },
  { icon: Clock, value: "24/7", label: "Support" }
]

// Components
function BookCard({ book, viewMode = 'grid', onAddToCart, onToggleWishlist }) {
  const finalPrice = book.price * (1 - book.discount / 100)

  if (viewMode === 'list') {
    return (
      <div className="card p-6 flex items-start space-x-4">
        <div className="flex-shrink-0 w-24 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
          <div className="text-gray-500 text-center text-xs">
            <BookOpen className="h-8 w-8 mx-auto mb-1" />
            Cover
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{book.title}</h3>
              <p className="text-gray-600 mb-2">{book.author}</p>
              <p className="text-sm text-gray-500 mb-3">{book.description}</p>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium ml-1">{book.rating}</span>
                  <span className="text-gray-400 text-sm ml-2">({book.reviews} reviews)</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-sm text-gray-500">{book.category}</span>
              </div>
            </div>
            
            <div className="text-right ml-4">
              <div className="flex items-center space-x-2 mb-2 justify-end">
                {book.discount > 0 && (
                  <span className="text-gray-400 text-sm line-through">${book.price}</span>
                )}
                <span className="text-xl font-bold text-gray-900">${finalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onToggleWishlist(book.id)}
                  className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
                >
                  <Heart className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => onAddToCart(book)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-4 group">
      <div className="relative mb-4">
        <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
          <div className="text-gray-500 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2" />
            <div className="text-sm">Cover Image</div>
          </div>
        </div>
        
        {book.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
            -{book.discount}%
          </div>
        )}
      </div>

      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-gray-600">
        {book.title}
      </h3>
      <p className="text-gray-600 text-sm mb-2">{book.author}</p>
      
      <div className="flex items-center mb-3">
        <div className="flex items-center">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium ml-1">{book.rating}</span>
        </div>
        <span className="text-gray-400 text-sm mx-2">•</span>
        <span className="text-gray-500 text-sm">{book.reviews} reviews</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {book.discount > 0 && (
            <span className="text-gray-400 text-sm line-through">${book.price}</span>
          )}
          <span className="text-lg font-bold text-gray-900">${finalPrice.toFixed(2)}</span>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => onToggleWishlist(book.id)}
            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button 
            onClick={() => onAddToCart(book)}
            className="bg-gray-500 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="flex items-center space-x-4 overflow-x-auto py-2">
      <Filter className="h-5 w-5 text-gray-500 flex-shrink-0" />
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selectedCategory === category.id
              ? 'bg-gray-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}

function SearchBar() {
  const [query, setQuery] = useState('')

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
      <input
        type="text"
        placeholder="Search eBooks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent w-64"
      />
    </div>
  )
}

function Header({ currentView, onViewChange, cartItems, onCartOpen, onAuthOpen }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => onViewChange('home')}
            className="flex items-center space-x-2"
          >
            <BookOpen className="h-8 w-8 text-gray-500" />
            <span className="text-xl font-bold text-gray-900">eBookStore</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onViewChange('home')}
              className={`font-medium ${currentView === 'home' ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'}`}
            >
              Home
            </button>
            <button 
              onClick={() => onViewChange('books')}
              className={`font-medium ${currentView === 'books' ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'}`}
            >
              Browse
            </button>
            <button 
              onClick={() => onViewChange('books')}
              className="text-gray-700 hover:text-gray-900 font-medium"
            >
              Categories
            </button>
            <button 
              onClick={() => onViewChange('books')}
              className="text-gray-700 hover:text-gray-900 font-medium"
            >
              Bestsellers
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <SearchBar />
            <button 
              onClick={onCartOpen}
              className="p-2 text-gray-700 hover:text-gray-900 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gray-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
            <button 
              onClick={onAuthOpen}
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
              <button 
                onClick={() => { onViewChange('home'); setIsMenuOpen(false); }}
                className="text-gray-700 hover:text-gray-900 font-medium text-left"
              >
                Home
              </button>
              <button 
                onClick={() => { onViewChange('books'); setIsMenuOpen(false); }}
                className="text-gray-700 hover:text-gray-900 font-medium text-left"
              >
                Browse
              </button>
              <div className="flex space-x-4 pt-4">
                <button 
                  onClick={() => { onCartOpen(); setIsMenuOpen(false); }}
                  className="flex items-center space-x-2 text-gray-700"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Cart ({cartItems.length})</span>
                </button>
                <button 
                  onClick={() => { onAuthOpen(); setIsMenuOpen(false); }}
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
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-gray-400" />
              <span className="text-xl font-bold">eBookStore</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your premier destination for digital books. Discover, learn, and grow with our extensive collection of eBooks across all genres.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span>support@ebookstore.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white">Home</button></li>
              <li><button className="hover:text-white">Browse Books</button></li>
              <li><button className="hover:text-white">Categories</button></li>
              <li><button className="hover:text-white">Bestsellers</button></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white">Help Center</button></li>
              <li><button className="hover:text-white">Contact Us</button></li>
              <li><button className="hover:text-white">Privacy Policy</button></li>
              <li><button className="hover:text-white">Terms of Service</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} eBookStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="h-6 w-6" />
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>

        <form className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                  placeholder="Enter your full name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-3">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-gray-600 hover:text-gray-900"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button className="btn-secondary">
              Google
            </button>
            <button className="btn-secondary">
              Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CartSidebar({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-6 w-6 text-gray-500" />
              <h2 className="text-xl font-semibold text-gray-900">Shopping Cart</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 mt-8">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.author}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">${item.price}</span>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-4 space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="btn-primary w-full py-3 flex items-center justify-center">
                Proceed to Checkout
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
              <button className="btn-secondary w-full py-3">
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Main Views
function HomeView({ onViewChange, onAddToCart, onToggleWishlist }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const filteredBooks = selectedCategory === 'all' 
    ? featuredBooks 
    : featuredBooks.filter(book => book.category.toLowerCase() === selectedCategory)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Your Next
              <span className="text-gray-300"> Favorite eBook</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Explore thousands of digital books across all genres. Instant delivery, lifetime access.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onViewChange('books')}
                className="btn-primary text-lg px-8 py-4"
              >
                Browse Collection
              </button>
              <button className="bg-transparent border-2 border-gray-500 text-white px-8 py-4 rounded-lg font-medium hover:bg-gray-500 transition-colors">
                View Bestsellers
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="h-8 w-8 text-gray-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured eBooks</h2>
              <p className="text-gray-600">Curated selection of our most popular titles</p>
            </div>
            <TrendingUp className="h-8 w-8 text-gray-500" />
          </div>

          <CategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {filteredBooks.slice(0, 4).map(book => (
              <BookCard 
                key={book.id} 
                book={book} 
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => onViewChange('books')}
              className="btn-primary text-lg px-8 py-4"
            >
              View All Books
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Reading?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of readers who have transformed their learning journey with our eBook collection.
          </p>
          <button className="btn-primary text-lg px-8 py-4 bg-gray-500 hover:bg-gray-600">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  )
}

function BooksView({ onAddToCart, onToggleWishlist }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('popular')

  const filteredBooks = selectedCategory === 'all' 
    ? featuredBooks 
    : featuredBooks.filter(book => book.category.toLowerCase() === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Browse eBooks</h1>
          <p className="text-gray-600">Discover our complete collection of digital books</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex-1">
            <SearchBar />
          </div>
          <div className="flex items-center gap-4">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-gray-500 text-white' : 'bg-white text-gray-600'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-gray-500 text-white' : 'bg-white text-gray-600'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <CategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Books Grid */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
            : 'space-y-4'
        }`}>
          {filteredBooks.map(book => (
            <BookCard 
              key={book.id} 
              book={book} 
              viewMode={viewMode}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-secondary px-8 py-3">
            Load More Books
          </button>
        </div>
      </div>
    </div>
  )
}

// Main Component
export default function Home() {
  const [currentView, setCurrentView] = useState('home')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [wishlist, setWishlist] = useState(new Set())

  const handleAddToCart = (book) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === book.id)
      if (existing) {
        return prev.map(item => 
          item.id === book.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...book, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveItem(id)
      return
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const handleToggleWishlist = (id) => {
    setWishlist(prev => {
      const newWishlist = new Set(prev)
      if (newWishlist.has(id)) {
        newWishlist.delete(id)
      } else {
        newWishlist.add(id)
      }
      return newWishlist
    })
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            onViewChange={setCurrentView}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )
      case 'books':
        return (
          <BooksView 
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )
      default:
        return (
          <HomeView 
            onViewChange={setCurrentView}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )
    }
  }

  return (
    <>
      <Header 
        currentView={currentView}
        onViewChange={setCurrentView}
        cartItems={cartItems}
        onCartOpen={() => setIsCartOpen(true)}
        onAuthOpen={() => setIsAuthOpen(true)}
      />
      
      <main className="flex-1">
        {renderView()}
      </main>
      
      <Footer />
      
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />
      
      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </>
  )
}