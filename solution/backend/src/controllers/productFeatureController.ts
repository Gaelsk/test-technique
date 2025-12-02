import { Request, Response } from 'express';
import { productFeatureService } from '../services/productFeatureService';

export const featureProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { eventId, productId } = req.params;
    const productIdNum = parseInt(productId, 10);

    if (isNaN(productIdNum)) {
      res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
      return;
    }

    const featuredProduct = await productFeatureService.featureProduct(eventId, productIdNum);

    res.status(200).json({
      success: true,
      message: 'Product featured successfully',
      data: featuredProduct
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to feature product'
    });
  }
};

export const unfeatureProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { eventId, productId } = req.params;
    const productIdNum = parseInt(productId, 10);

    if (isNaN(productIdNum)) {
      res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
      return;
    }

    await productFeatureService.unfeatureProduct(eventId, productIdNum);

    res.status(200).json({
      success: true,
      message: 'Product unfeatured successfully'
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to unfeature product'
    });
  }
};

export const getFeaturedProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { eventId } = req.params;
    const featuredProduct = await productFeatureService.getFeaturedProduct(eventId);

    if (!featuredProduct) {
      res.status(404).json({
        success: false,
        message: 'No featured product found for this event'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: featuredProduct
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get featured product'
    });
  }
};

