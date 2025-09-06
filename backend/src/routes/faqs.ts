import express from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all FAQs
router.get('/', async (req: express.Request, res: express.Response) => {
  try {
    const { category } = req.query;
    
    const whereClause: any = { isActive: true };
    if (category) {
      whereClause.category = category;
    }

    const faqs = await prisma.fAQ.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    });

    res.json({ faqs });
  } catch (error) {
    console.error('Get FAQs error:', error);
    res.status(500).json({ error: 'Failed to fetch FAQs' });
  }
});

// Get FAQ by ID
router.get('/:id', async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;

    const faq = await prisma.fAQ.findUnique({
      where: { id }
    });

    if (!faq) {
      return res.status(404).json({ error: 'FAQ not found' });
    }

    res.json({ faq });
  } catch (error) {
    console.error('Get FAQ error:', error);
    res.status(500).json({ error: 'Failed to fetch FAQ' });
  }
});

// Create FAQ (Admin/Moderator only)
router.post('/', [
  body('question').trim().isLength({ min: 10 }),
  body('answer').trim().isLength({ min: 20 }),
  body('category').trim().isLength({ min: 2 })
], async (req: express.Request, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { question, answer, category } = req.body;

    const faq = await prisma.fAQ.create({
      data: {
        question,
        answer,
        category
      }
    });

    res.status(201).json({
      message: 'FAQ created successfully',
      faq
    });
  } catch (error) {
    console.error('Create FAQ error:', error);
    res.status(500).json({ error: 'Failed to create FAQ' });
  }
});

// Update FAQ (Admin/Moderator only)
router.put('/:id', [
  body('question').optional().trim().isLength({ min: 10 }),
  body('answer').optional().trim().isLength({ min: 20 }),
  body('category').optional().trim().isLength({ min: 2 }),
  body('isActive').optional().isBoolean()
], async (req: express.Request, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updateData = req.body;

    const faq = await prisma.fAQ.update({
      where: { id },
      data: updateData
    });

    res.json({
      message: 'FAQ updated successfully',
      faq
    });
  } catch (error) {
    console.error('Update FAQ error:', error);
    res.status(500).json({ error: 'Failed to update FAQ' });
  }
});

// Delete FAQ (Admin only)
router.delete('/:id', async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;

    await prisma.fAQ.delete({
      where: { id }
    });

    res.json({ message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('Delete FAQ error:', error);
    res.status(500).json({ error: 'Failed to delete FAQ' });
  }
});

// Get FAQ categories
router.get('/categories/list', async (req: express.Request, res: express.Response) => {
  try {
    const categories = await prisma.fAQ.findMany({
      select: { category: true },
      where: { isActive: true },
      distinct: ['category']
    });

    const categoryList = categories.map(cat => cat.category);
    res.json({ categories: categoryList });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

export default router;
