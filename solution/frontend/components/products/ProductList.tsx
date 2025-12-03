'use client'

import { useMemo, useState } from 'react'
import { FixedSizeGrid } from 'react-window'
import { ProductCard } from './ProductCard'
import { useProducts } from '@/hooks/useProducts'
import { debounce } from '@/lib/debounce'

export function ProductList() {
  const { products, loading, error } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')

  // Debounced search
  const debouncedSetSearchTerm = useMemo(
    () => debounce((value: string) => setSearchTerm(value), 300),
    []
  )

  // Memoized filtered products
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products

    const query = searchTerm.toLowerCase()
    return products.filter((p) => p.name.toLowerCase().includes(query))
  }, [products, searchTerm])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">Erreur: {error}</p>
      </div>
    )
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">
          {searchTerm ? 'Aucun produit trouvé' : 'Aucun produit disponible'}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          onChange={(e) => debouncedSetSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}


