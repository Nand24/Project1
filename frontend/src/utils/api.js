// Backend API client
const API_BASE_URL = 'http://localhost:9000/api'

export async function searchProducts(query, city = '') {
  if (!query || query.trim() === '') {
    throw new Error('Query is required')
  }

  const params = new URLSearchParams({
    query: query.trim(),
    ...(city && { city })
  })

  const response = await fetch(`${API_BASE_URL}/search?${params}`)
  
  if (!response.ok) {
    throw new Error(`Search failed: ${response.statusText}`)
  }

  const data = await response.json()
  return data
}

export async function getHealth() {
  const response = await fetch(`${API_BASE_URL}/health`)
  if (!response.ok) {
    throw new Error('Backend health check failed')
  }
  return response.json()
}

export async function getMatches({ productName = '', city = '', limit = 50 } = {}) {
  const params = new URLSearchParams()
  if (productName) params.set('productName', productName)
  if (city) params.set('city', city)
  params.set('limit', String(limit))

  const response = await fetch(`${API_BASE_URL}/matches?${params}`)
  if (!response.ok) throw new Error('Failed to fetch matches')
  return response.json()
}
