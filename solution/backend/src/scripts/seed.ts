import dotenv from 'dotenv';
import { connectDatabase } from '../config/database';
import { LiveEvent } from '../models/LiveEvent';
import { Product } from '../models/Product';
import { Order } from '../models/Order';
import mongoose from 'mongoose';

dotenv.config();

interface SeedData {
  liveEvents: any[];
  products: any[];
  orders: any[];
}

const generateSeedData = (): SeedData => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  // Generate LiveEvents
  const liveEvents = [
    {
      title: 'Vente Flash - Mode Été',
      description: 'Découvrez notre collection été avec des réductions exceptionnelles !',
      startTime: yesterday,
      endTime: new Date(yesterday.getTime() + 2 * 60 * 60 * 1000),
      status: 'ended',
      participants: [
        {
          sellerId: 101,
          storeName: 'Fashion Store',
          sellerName: 'Marie Dupont',
          status: 'active'
        }
      ],
      productIds: [],
      viewerCount: 250,
      totalSales: 0
    },
    {
      title: 'Live Shopping - Électronique',
      description: 'Nouveautés tech et gadgets à prix réduits',
      startTime: now,
      endTime: new Date(now.getTime() + 3 * 60 * 60 * 1000),
      status: 'live',
      participants: [
        {
          sellerId: 102,
          storeName: 'Tech World',
          sellerName: 'Jean Martin',
          status: 'active'
        },
        {
          sellerId: 103,
          storeName: 'Gadget Pro',
          sellerName: 'Sophie Bernard',
          status: 'active'
        }
      ],
      productIds: [],
      viewerCount: 180,
      totalSales: 0
    },
    {
      title: 'Beauté & Cosmétiques - Soirée Spéciale',
      description: 'Tous vos produits de beauté préférés en direct',
      startTime: tomorrow,
      endTime: new Date(tomorrow.getTime() + 2 * 60 * 60 * 1000),
      status: 'scheduled',
      participants: [
        {
          sellerId: 104,
          storeName: 'Beauty Corner',
          sellerName: 'Emma Laurent',
          status: 'active'
        }
      ],
      productIds: [],
      viewerCount: 0,
      totalSales: 0
    }
  ];

  // Generate Products
  const products = [
    // Products for Event 1 (ended)
    {
      productId: 1001,
      name: 'Robe d\'été légère',
      price: 59.99,
      salePrice: 39.99,
      thumbnail: 'https://example.com/images/robe-ete.jpg',
      description: 'Robe légère et confortable pour l\'été',
      stock: 15,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 12,
      salesAmount: 479.88
    },
    {
      productId: 1002,
      name: 'Short en jean',
      price: 29.99,
      salePrice: 19.99,
      thumbnail: 'https://example.com/images/short-jean.jpg',
      description: 'Short en jean classique',
      stock: 8,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 5,
      salesAmount: 99.95
    },
    // Products for Event 2 (live)
    {
      productId: 2001,
      name: 'Smartphone Pro Max',
      price: 899.99,
      salePrice: 749.99,
      thumbnail: 'https://example.com/images/smartphone.jpg',
      description: 'Dernier modèle avec toutes les fonctionnalités',
      stock: 25,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 8,
      salesAmount: 5999.92
    },
    {
      productId: 2002,
      name: 'Écouteurs sans fil',
      price: 129.99,
      salePrice: 89.99,
      thumbnail: 'https://example.com/images/earbuds.jpg',
      description: 'Qualité sonore exceptionnelle',
      stock: 50,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 15,
      salesAmount: 1349.85
    },
    {
      productId: 2003,
      name: 'Tablette 10 pouces',
      price: 299.99,
      salePrice: 249.99,
      thumbnail: 'https://example.com/images/tablet.jpg',
      description: 'Parfaite pour le travail et les loisirs',
      stock: 12,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 3,
      salesAmount: 749.97
    },
    {
      productId: 2004,
      name: 'Montre connectée',
      price: 199.99,
      salePrice: 149.99,
      thumbnail: 'https://example.com/images/smartwatch.jpg',
      description: 'Suivez votre activité au quotidien',
      stock: 30,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 10,
      salesAmount: 1499.90
    },
    // Products for Event 3 (scheduled)
    {
      productId: 3001,
      name: 'Crème hydratante visage',
      price: 24.99,
      salePrice: 19.99,
      thumbnail: 'https://example.com/images/creme.jpg',
      description: 'Hydratation intense 24h',
      stock: 100,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 0,
      salesAmount: 0
    },
    {
      productId: 3002,
      name: 'Sérum anti-âge',
      price: 49.99,
      salePrice: 39.99,
      thumbnail: 'https://example.com/images/serum.jpg',
      description: 'Réduit les signes de l\'âge',
      stock: 75,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 0,
      salesAmount: 0
    },
    {
      productId: 3003,
      name: 'Masque facial purifiant',
      price: 19.99,
      salePrice: 14.99,
      thumbnail: 'https://example.com/images/masque.jpg',
      description: 'Purifie et nettoie en profondeur',
      stock: 60,
      liveEventId: null as any,
      featuredTime: null,
      salesCount: 0,
      salesAmount: 0
    }
  ];

  // Generate Orders
  const orders = [
    // Orders for Event 1
    {
      orderId: 'ORD-001',
      liveEventId: null as any,
      sellerId: 101,
      userId: 1001,
      items: [
        { productId: 1001, quantity: 2, price: 39.99 },
        { productId: 1002, quantity: 1, price: 19.99 }
      ],
      total: 99.97,
      status: 'completed',
      createdAt: new Date(yesterday.getTime() + 30 * 60 * 1000)
    },
    {
      orderId: 'ORD-002',
      liveEventId: null as any,
      sellerId: 101,
      userId: 1002,
      items: [
        { productId: 1001, quantity: 1, price: 39.99 }
      ],
      total: 39.99,
      status: 'completed',
      createdAt: new Date(yesterday.getTime() + 45 * 60 * 1000)
    },
    // Orders for Event 2
    {
      orderId: 'ORD-003',
      liveEventId: null as any,
      sellerId: 102,
      userId: 2001,
      items: [
        { productId: 2001, quantity: 1, price: 749.99 },
        { productId: 2002, quantity: 1, price: 89.99 }
      ],
      total: 839.98,
      status: 'completed',
      createdAt: new Date(now.getTime() - 60 * 60 * 1000)
    },
    {
      orderId: 'ORD-004',
      liveEventId: null as any,
      sellerId: 102,
      userId: 2002,
      items: [
        { productId: 2001, quantity: 1, price: 749.99 }
      ],
      total: 749.99,
      status: 'completed',
      createdAt: new Date(now.getTime() - 45 * 60 * 1000)
    },
    {
      orderId: 'ORD-005',
      liveEventId: null as any,
      sellerId: 103,
      userId: 2003,
      items: [
        { productId: 2003, quantity: 1, price: 249.99 },
        { productId: 2004, quantity: 2, price: 149.99 }
      ],
      total: 549.97,
      status: 'completed',
      createdAt: new Date(now.getTime() - 30 * 60 * 1000)
    },
    {
      orderId: 'ORD-006',
      liveEventId: null as any,
      sellerId: 103,
      userId: 2004,
      items: [
        { productId: 2004, quantity: 1, price: 149.99 }
      ],
      total: 149.99,
      status: 'pending',
      createdAt: new Date(now.getTime() - 15 * 60 * 1000)
    }
  ];

  return { liveEvents, products, orders };
};

const seedDatabase = async (): Promise<void> => {
  try {
    console.log('🌱 Starting database seeding...\n');

    await connectDatabase();

    const { liveEvents, products, orders } = generateSeedData();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await LiveEvent.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log('✅ Existing data cleared\n');

    // Seed LiveEvents
    console.log('📅 Creating LiveEvents...');
    const createdEvents: any[] = [];

    for (const eventData of liveEvents) {
      const event = new LiveEvent(eventData);
      await event.save();
      createdEvents.push(event);
      console.log(`  ✓ Created event: ${event.title} (${event.status})`);
    }
    console.log(`✅ Created ${createdEvents.length} LiveEvents\n`);

    // Seed Products and link to events
    console.log('🛍️  Creating Products...');
    const createdProducts: any[] = [];
    let productIndex = 0;

    // Event 1: 2 products
    for (let i = 0; i < 2; i++) {
      const productData = { ...products[productIndex] };
      productData.liveEventId = createdEvents[0]._id;

      const product = new Product(productData);
      await product.save();
      createdProducts.push(product);
      createdEvents[0].productIds.push(product._id);
      console.log(`  ✓ Created product: ${product.name}`);
      productIndex++;
    }

    // Event 2: 4 products
    for (let i = 0; i < 4; i++) {
      const productData = { ...products[productIndex] };
      productData.liveEventId = createdEvents[1]._id;

      const product = new Product(productData);
      await product.save();
      createdProducts.push(product);
      createdEvents[1].productIds.push(product._id);
      console.log(`  ✓ Created product: ${product.name}`);
      productIndex++;
    }

    // Event 3: 3 products
    for (let i = 0; i < 3; i++) {
      const productData = { ...products[productIndex] };
      productData.liveEventId = createdEvents[2]._id;

      const product = new Product(productData);
      await product.save();
      createdProducts.push(product);
      createdEvents[2].productIds.push(product._id);
      console.log(`  ✓ Created product: ${product.name}`);
      productIndex++;
    }

    // Update events with productIds
    for (const event of createdEvents) {
      await event.save();
    }

    console.log(`✅ Created ${createdProducts.length} Products\n`);

    // Seed Orders
    console.log('📦 Creating Orders...');

    let orderIndex = 0;
    for (const orderData of orders) {
      let eventIndex = 0;
      if (orderIndex < 2) {
        eventIndex = 0; // First 2 orders for event 1
      } else {
        eventIndex = 1; // Rest for event 2
      }

      orderData.liveEventId = createdEvents[eventIndex]._id;

      const order = new Order(orderData);
      await order.save();
      console.log(`  ✓ Created order: ${order.orderId} (${order.status})`);
      orderIndex++;
    }

    console.log(`✅ Created ${orders.length} Orders\n`);

    // Update event totalSales
    for (let i = 0; i < createdEvents.length; i++) {
      const eventOrders = await Order.find({
        liveEventId: createdEvents[i]._id,
        status: 'completed'
      });
      const totalSales = eventOrders.reduce((sum, order) => sum + order.total, 0);
      createdEvents[i].totalSales = totalSales;
      await createdEvents[i].save();
    }

    console.log('✨ Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - ${createdEvents.length} LiveEvents`);
    console.log(`   - ${createdProducts.length} Products`);
    console.log(`   - ${orders.length} Orders`);
    console.log(`   - Using MongoDB database\n`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run seeder
seedDatabase().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});

export default seedDatabase;

