import React from 'react'

export default function ProductCard({ product }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm">
      <div className="flex items-start gap-4">
        <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded" />
        <div className="flex-1">
          <h3 className="font-semibold">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.quantity}</p>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold">₹{product.price}</div>
          <div className="text-xs text-gray-500">{product.platform}</div>
        </div>
      </div>
    </div>
  )
}
