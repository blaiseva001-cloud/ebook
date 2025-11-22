'use client'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useState } from 'react'

export default function BookCard({ book }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const finalPrice = book.price * (1 - book.discount / 100)

  return (
    <div className="card p-4 group">
      <div className="relative mb-4">
        <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
          <div className="text-gray-500 text-center">
            <div className="text-sm">Cover Image</div>
            <div className="text-xs">{book.title}</div>
          </div>
        </div>
        
        {book.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
            -{book.discount}%
          </div>
        )}
        
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={`absolute top-2 right-2 p-2 rounded-full ${
            isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
          } transition-colors`}
        >
          <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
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
        <button className="bg-gray-500 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors">
          <ShoppingCart className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}