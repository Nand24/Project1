import React from 'react'
import { useSearchParams } from 'react-router-dom'
import dummy from '../data/dummyResults'
import ProductCard from '../components/ProductCard'

export default function Results() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''

  const results = dummy.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold">Results for "{q}"</h2>

      {results.length === 0 ? (
        <p className="mt-4 text-gray-600">No results found. Try a different query.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
