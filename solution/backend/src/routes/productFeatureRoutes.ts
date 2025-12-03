import { Router } from 'express';
import Joi from 'joi';
import {
  featureProduct,
  unfeatureProduct,
  getFeaturedProduct
} from '../controllers/productFeatureController';
import { validate, productFeatureSchema } from '../middleware/validation';

const router = Router();

/**
 * @swagger
 * /api/live-events/{eventId}/products/{productId}/feature:
 *   post:
 *     summary: Mettre en avant un produit dans un événement live
 *     tags: [Product Features]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'événement live
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     responses:
 *       200:
 *         description: Produit mis en avant avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Product featured successfully
 *                 data:
 *                   $ref: '#/components/schemas/FeaturedProduct'
 *       400:
 *         description: Erreur de validation ou produit déjà mis en avant
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post(
  '/:eventId/products/:productId/feature',
  validate(productFeatureSchema),
  featureProduct
);

/**
 * @swagger
 * /api/live-events/{eventId}/products/{productId}/feature:
 *   delete:
 *     summary: Retirer un produit de la mise en avant
 *     tags: [Product Features]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'événement live
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du produit
 *     responses:
 *       200:
 *         description: Produit retiré de la mise en avant avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Erreur de validation ou produit non mis en avant
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete(
  '/:eventId/products/:productId/feature',
  validate(productFeatureSchema),
  unfeatureProduct
);

/**
 * @swagger
 * /api/live-events/{eventId}/products/featured:
 *   get:
 *     summary: Récupérer le produit actuellement mis en avant
 *     tags: [Product Features]
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'événement live
 *     responses:
 *       200:
 *         description: Produit mis en avant récupéré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/FeaturedProduct'
 *       404:
 *         description: Aucun produit mis en avant pour cet événement
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
  '/:eventId/products/featured',
  validate(Joi.object({ eventId: Joi.string().required() })),
  getFeaturedProduct
);

export default router;
