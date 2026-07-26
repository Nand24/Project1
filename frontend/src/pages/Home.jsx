import React, { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import { getHealth } from '../utils/api'

export default function Home() {
  const [backendStatus, setBackendStatus] = useState('checking')

  useEffect(() => {
    const checkBackend = async () => {
      try {
        await getHealth()
        setBackendStatus('connected')
      } catch (err) {
        setBackendStatus('disconnected')
      }
    }
    checkBackend()
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold">Local Grocery Price Comparison</h1>
        <p className="text-gray-600 mt-2">Compare prices across local platforms for the best deal.</p>
        
        {/* Backend Status */}
        <div className="mt-4 inline-block">
          {backendStatus === 'connected' && (
            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
              ✓ Backend connected
            </span>
          )}
          {backendStatus === 'disconnected' && (
            <span className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full">
              ✗ Backend offline
            </span>
          )}
          {backendStatus === 'checking' && (
            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full">
              ⏳ Checking backend...
            </span>
          )}
        </div>
      </header>

      <main>
        <SearchBar />
        <div className="mt-6 text-center">
          <a href="/matches" className="text-blue-600 hover:underline">View stored price matches</a>
        </div>
        <section className="mt-12 text-center text-gray-500">
          <p>Try searching for "milk", "eggs", "bread", or "bananas".</p>
        </section>
      </main>
    </div>
  )
}
