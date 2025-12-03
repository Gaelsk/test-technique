import swaggerJsdoc from 'swagger-jsdoc';
import { SwaggerDefinition } from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Live Shopping Platform API',
    version: '1.0.0',
    description: 'API documentation for the Live Shopping Platform backend',
    contact: {
      name: 'API Support',
    },
  },
  servers: [
    {
      url: process.env.API_URL || 'http://localhost:3000',
      description: 'Development server',
    },
  ],
  tags: [
    {
      name: 'Product Features',
      description: 'Endpoints for managing featured products in live events',
    },
    {
      name: 'Statistics',
      description: 'Endpoints for retrieving live event statistics',
    },
    {
      name: 'Admin',
      description: 'Admin endpoints for monitoring and management',
    },
    {
      name: 'Health',
      description: 'Health check endpoint',
    },
  ],
  components: {
    schemas: {
      Error: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false,
          },
          message: {
            type: 'string',
            example: 'Error message',
          },
        },
      },
      SuccessResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true,
          },
          message: {
            type: 'string',
            example: 'Operation successful',
          },
        },
      },
      FeaturedProduct: {
        type: 'object',
        properties: {
          productId: {
            type: 'number',
            example: 2001,
          },
          name: {
            type: 'string',
            example: 'Smartphone Pro Max',
          },
          price: {
            type: 'number',
            example: 899.99,
          },
          salePrice: {
            type: 'number',
            example: 749.99,
          },
          thumbnail: {
            type: 'string',
            example: 'https://example.com/images/smartphone.jpg',
          },
          featuredAt: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
      LiveEventStats: {
        type: 'object',
        properties: {
          totalViewers: {
            type: 'number',
            example: 180,
          },
          totalSales: {
            type: 'number',
            example: 2289.94,
          },
          totalProducts: {
            type: 'number',
            example: 4,
          },
          participants: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                sellerId: {
                  type: 'number',
                  example: 102,
                },
                sales: {
                  type: 'number',
                  example: 1589.97,
                },
              },
            },
          },
        },
      },
      RateLimitStats: {
        type: 'object',
        properties: {
          ip: {
            type: 'string',
            example: '192.168.1.1',
          },
          userId: {
            type: 'number',
            example: 1001,
          },
          violations: {
            type: 'number',
            example: 2,
          },
          bannedUntil: {
            type: 'string',
            format: 'date-time',
            nullable: true,
          },
          requests: {
            type: 'number',
            example: 45,
          },
        },
      },
    },
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
};

const options = {
  definition: swaggerDefinition,
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);

