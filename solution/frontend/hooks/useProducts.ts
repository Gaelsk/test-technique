'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'

interface Product {
  id: string
  name: string
  price: number
  salePrice?: number
  thumbnail?: string
  description?: string
}

const CACHE_KEY = 'products_cache'
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

interface CacheData {
  data: Product[]
  timestamp: number
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check cache first
  const getCachedData = useCallback((): Product[] | null => {
    if (typeof window === 'undefined') return null

    try {
      const cached = localStorage.getItem(CACHE_KEY)
      if (!cached) return null

      const { data, timestamp }: CacheData = JSON.parse(cached)
      const now = Date.now()

      if (now - timestamp < CACHE_DURATION) {
        return data
      }

      // Cache expired, remove it
      localStorage.removeItem(CACHE_KEY)
      return null
    } catch {
      return null
    }
  }, [])

  // Save to cache
  const saveToCache = useCallback((data: Product[]) => {
    if (typeof window === 'undefined') return

    try {
      const cacheData: CacheData = {
        data,
        timestamp: Date.now(),
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData))
    } catch {
      // Ignore cache errors
    }
  }, [])

  useEffect(() => {
    // Try cache first
    const cached = getCachedData()
    if (cached) {
      setProducts(cached)
      setLoading(false)
      return
    }

    // Fetch from API
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/products')
        
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()
        setProducts(data)
        saveToCache(data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [getCachedData, saveToCache])

  return { products, loading, error }
}


