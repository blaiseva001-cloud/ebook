'use client'
import { Filter } from 'lucide-react'

const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'programming', name: 'Programming' },
  { id: 'technology', name: 'Technology' },
  { id: 'business', name: 'Business' },
  { id: 'fiction', name: 'Fiction' },
  { id: 'science', name: 'Science' }
]

export default function CategoryFilter({ selectedCategory, onCategoryChange }) {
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