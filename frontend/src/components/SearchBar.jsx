import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  function onSubmit(e) {
    e.preventDefault()
    const trimmed = q.trim()
    if (!trimmed) return
    navigate(`/results?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <input
        aria-label="Search products"
        className="flex-1 p-3 rounded-md border border-gray-200 shadow-sm"
        placeholder="Search for products (e.g., milk, eggs)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="px-4 py-3 bg-blue-600 text-white rounded-md">Search</button>
    </form>
  )
}
