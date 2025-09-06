import express from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all queries (with pagination)
router.get('/', async (req: express.Request, res: express.Response) => {
  try {
    const { page = '1', limit = '10', status } = req.query;
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    const whereClause: any = {};
    if (status) {
      whereClause.status = status;
    }

    const [queries, total] = await Promise.all([
      prisma.query.findMany({
        where: whereClause,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum
      }),
      prisma.query.count({ where: whereClause })
    ]);

    res.json({
      queries,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Get queries error:', error);
    res.status(500).json({ error: 'Failed to fetch queries' });
  }
});

// Get query by ID
router.get('/:id', async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;

    const query = await prisma.query.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    if (!query) {
      return res.status(404).json({ error: 'Query not found' });
    }

    res.json({ query });
  } catch (error) {
    console.error('Get query error:', error);
    res.status(500).json({ error: 'Failed to fetch query' });
  }
});

// Create query (requires authentication)
router.post('/', [
  body('question').trim().isLength({ min: 10 })
], async (req: express.Request, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { question } = req.body;
    const userId = (req as any).user.id;

    const query = await prisma.query.create({
      data: {
        question,
        userId
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.status(201).json({
      message: 'Query submitted successfully',
      query
    });
  } catch (error) {
    console.error('Create query error:', error);
    res.status(500).json({ error: 'Failed to submit query' });
  }
});

// Answer query (Moderator/Admin only)
router.put('/:id/answer', [
  body('answer').trim().isLength({ min: 10 })
], async (req: express.Request, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { answer } = req.body;

    const query = await prisma.query.update({
      where: { id },
      data: {
        answer,
        status: 'ANSWERED'
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.json({
      message: 'Query answered successfully',
      query
    });
  } catch (error) {
    console.error('Answer query error:', error);
    res.status(500).json({ error: 'Failed to answer query' });
  }
});

// Close query (Moderator/Admin only)
router.patch('/:id/close', async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;

    const query = await prisma.query.update({
      where: { id },
      data: { status: 'CLOSED' }
    });

    res.json({
      message: 'Query closed successfully',
      query
    });
  } catch (error) {
    console.error('Close query error:', error);
    res.status(500).json({ error: 'Failed to close query' });
  }
});

// Get user's own queries
router.get('/my/queries', async (req: express.Request, res: express.Response) => {
  try {
    const userId = (req as any).user.id;

    const queries = await prisma.query.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json({ queries });
  } catch (error) {
    console.error('Get user queries error:', error);
    res.status(500).json({ error: 'Failed to fetch user queries' });
  }
});

export default router;
