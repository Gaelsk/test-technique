import { NextResponse } from 'next/server'

// Mock API endpoint for products
export async function GET() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const products = [
    {
      id: '1',
      name: 'Smartphone Pro Max',
      price: 899.99,
      salePrice: 749.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Smartphone',
      description: 'Dernier modèle avec toutes les fonctionnalités',
    },
    {
      id: '2',
      name: 'Écouteurs sans fil',
      price: 129.99,
      salePrice: 89.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Earbuds',
      description: 'Qualité sonore exceptionnelle',
    },
    {
      id: '3',
      name: 'Tablette 10 pouces',
      price: 299.99,
      salePrice: 249.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Tablet',
      description: 'Parfaite pour le travail et les loisirs',
    },
    {
      id: '4',
      name: 'Montre connectée',
      price: 199.99,
      salePrice: 149.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Watch',
      description: 'Suivez votre activité au quotidien',
    },
    {
      id: '5',
      name: 'Casque audio premium',
      price: 249.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Headphones',
      description: 'Réduction de bruit active',
    },
    {
      id: '6',
      name: 'Enceinte Bluetooth',
      price: 79.99,
      salePrice: 59.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Speaker',
      description: 'Son puissant et portable',
    },
    {
      id: '7',
      name: 'Clavier mécanique',
      price: 149.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Keyboard',
      description: 'Rétroéclairage RGB personnalisable',
    },
    {
      id: '8',
      name: 'Souris gaming',
      price: 69.99,
      salePrice: 49.99,
      thumbnail: 'https://via.placeholder.com/300x300?text=Mouse',
      description: 'Précision et réactivité optimales',
    },
  ]

  return NextResponse.json(products)
}


