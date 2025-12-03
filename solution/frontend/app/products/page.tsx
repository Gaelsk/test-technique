import { Suspense } from 'react'
import dynamic from 'next/dynamic'

// Lazy load the ProductList component for code splitting
const ProductList = dynamic(() => import('@/components/products/ProductList').then(mod => ({ default: mod.ProductList })), {
  loading: () => (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
  ssr: false, // Disable SSR for this component since it uses client-side hooks
})

export const metadata = {
  title: 'Liste des Produits',
  description: 'Parcourez notre catalogue de produits',
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Liste des Produits
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Découvrez notre sélection de produits
          </p>
        </div>

        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          }
        >
          <ProductList />
        </Suspense>
      </div>
    </div>
  )
}


