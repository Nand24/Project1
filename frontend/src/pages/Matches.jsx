import React, { useEffect, useState } from 'react'
import { getMatches } from '../utils/api'
import ProductCard from '../components/ProductCard'

export default function Matches() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getMatches({ limit: 100 })
        // API returns { success, count, items }
        setItems(data.items || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4">Stored Price Matches</h2>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 mb-6">
          <p className="font-semibold">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {loading ? (
        <p className="text-gray-600">Loading matches...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-600">No stored matches yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((m) => (
            // Map PriceMatch shape to ProductCard props
            <ProductCard key={m._id} product={{ name: m.productName, store: m.store, price: m.price, category: '' }} />
          ))}
        </div>
      )}
    </div>
  )
}
