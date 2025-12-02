# Database Seeder

This seeder populates the database with sample data for testing and development.

## Usage

### With npm script:
```bash
npm run seed
```

### Direct execution:
```bash
tsx src/scripts/seed.ts
```

## What it seeds

The seeder creates:

- **3 LiveEvents** with different statuses:
  - 1 ended event (yesterday)
  - 1 live event (currently running)
  - 1 scheduled event (tomorrow)

- **9 Products** distributed across events:
  - 2 products for the ended event (fashion items)
  - 4 products for the live event (electronics)
  - 3 products for the scheduled event (beauty products)

- **6 Orders** with various statuses:
  - 2 completed orders for the ended event
  - 4 orders (3 completed, 1 pending) for the live event

## Data Structure

### LiveEvents
- Different statuses: `scheduled`, `live`, `ended`
- Multiple participants (sellers)
- Linked products via `productIds` array
- Viewer counts and sales totals

### Products
- Unique `productId` numbers
- Prices and sale prices
- Stock levels
- Sales statistics
- Linked to events via `liveEventId`

### Orders
- Unique `orderId` strings
- Multiple items per order
- Different statuses: `pending`, `completed`, `cancelled`
- Linked to events and sellers

## Environment Variables

The seeder respects the same environment variables as the main application:

- `USE_MOCK_DB=true` - Use mock database (in-memory)
- `MONGODB_URI` - MongoDB connection string (if not using mock)

## Notes

- The seeder will **clear all existing data** before seeding
- Works with both real MongoDB and mock database
- Automatically calculates `totalSales` for each event
- Links products to events via `productIds` array

