import React from 'react'
import SearchBar from '../components/SearchBar'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold">Local Grocery Price Comparison</h1>
        <p className="text-gray-600 mt-2">Compare prices across local platforms for the best deal.</p>
      </header>

      <main>
        <SearchBar />
        <section className="mt-12 text-center text-gray-500">
          <p>Try searching for "milk", "eggs", or "bread".</p>
        </section>
      </main>
    </div>
  )
}
