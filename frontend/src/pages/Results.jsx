import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchProducts } from '../utils/api'
import ProductCard from '../components/ProductCard'

export default function Results() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!q.trim()) {
      setResults([])
      setLoading(false)
      return
    }

    const fetchResults = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await searchProducts(q)
        setResults(data.results || [])
      } catch (err) {
        setError(err.message)
        console.error('Search error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [q])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-2">Results for "{q}"</h2>
      <p className="text-gray-600 mb-6">
        {loading ? 'Searching...' : `Found ${results.length} result${results.length !== 1 ? 's' : ''}`}
      </p>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 mb-6">
          <p className="font-semibold">Error</p>
          <p className="text-sm">{error}</p>
          <p className="text-xs mt-2 text-red-600">
            Make sure the backend is running on http://localhost:5000
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-4 border-blue-300 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Searching for products...</p>
          </div>
        </div>
      ) : results.length === 0 ? (
        <p className="text-gray-600">No results found. Try a different query.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
