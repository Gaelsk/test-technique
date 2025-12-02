import { Router } from 'express';
import Joi from 'joi';
import {
  featureProduct,
  unfeatureProduct,
  getFeaturedProduct
} from '../controllers/productFeatureController';
import { validate, productFeatureSchema } from '../middleware/validation';

const router = Router();

router.post(
  '/:eventId/products/:productId/feature',
  validate(productFeatureSchema),
  featureProduct
);

router.delete(
  '/:eventId/products/:productId/feature',
  validate(productFeatureSchema),
  unfeatureProduct
);

router.get(
  '/:eventId/products/featured',
  validate(Joi.object({ eventId: Joi.string().required() })),
  getFeaturedProduct
);

export default router;

