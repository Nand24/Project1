import React from 'react'

export default function ProductCard({ product }) {
  // Handle both backend format (store, category) and old format (platform, quantity)
  const store = product.store || product.platform
  const price = product.price || 0
  
  return (
    <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        {product.image && (
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-16 h-16 object-cover rounded flex-shrink-0" 
          />
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800">{product.name}</h3>
          <p className="text-sm text-gray-500">
            {product.category || 'General'}
          </p>
          <p className="text-xs text-gray-400 mt-1">{store}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-lg font-bold text-blue-600">${price.toFixed(2)}</div>
          <div className="text-xs text-gray-500">USD</div>
        </div>
      </div>
    </div>
  )
}
