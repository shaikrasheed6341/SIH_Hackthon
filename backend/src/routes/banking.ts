import express from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all banking information
router.get('/', async (req: express.Request, res: express.Response) => {
  try {
    const { type } = req.query;
    
    const whereClause: any = { isActive: true };
    if (type) {
      whereClause.type = type;
    }

    const bankingInfo = await prisma.bankingInfo.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    });

    res.json({ bankingInfo });
  } catch (error) {
    console.error('Get banking info error:', error);
    res.status(500).json({ error: 'Failed to fetch banking information' });
  }
});

// Get banking info by ID
router.get('/:id', async (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;

    const bankingInfo = await prisma.bankingInfo.findUnique({
      where: { id }
    });

    if (!bankingInfo) {
      return res.status(404).json({ error: 'Banking information not found' });
    }

    res.json({ bankingInfo });
  } catch (error) {
    console.error('Get banking info error:', error);
    res.status(500).json({ error: 'Failed to fetch banking information' });
  }
});

// Create banking info (Moderator/Admin only)
router.post('/', [
  body('title').trim().isLength({ min: 5 }),
  body('description').trim().isLength({ min: 20 }),
  body('type').isIn(['AADHAAR_LINKED', 'DBT_ENABLED', 'BOTH']),
  body('features').isArray({ min: 1 })
], async (req: express.Request, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, type, features } = req.body;

    const bankingInfo = await prisma.bankingInfo.create({
      data: {
        title,
        description,
        type,
        features
      }
    });

    res.status(201).json({
      message: 'Banking information created successfully',
      bankingInfo
    });
  } catch (error) {
    console.error('Create banking info error:', error);
    res.status(500).json({ error: 'Failed to create banking information' });
  }
});

// Update banking info (Moderator/Admin only)
router.put('/:id', [
  body('title').optional().trim().isLength({ min: 5 }),
  body('description').optional().trim().isLength({ min: 20 }),
  body('type').optional().isIn(['AADHAAR_LINKED', 'DBT_ENABLED', 'BOTH']),
  body('features').optional().isArray({ min: 1 }),
  body('isActive').optional().isBoolean()
], async (req: express.Request, res: express.Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updateData = req.body;

    const bankingInfo = await prisma.bankingInfo.update({
      where: { id },
      data: updateData
    });

    res.json({
      message: 'Banking information updated successfully',
      bankingInfo
    });
  } catch (error) {
    console.error('Update banking info error:', error);
    res.status(500).json({ error: 'Failed to update banking information' });
  }
});

// Get banking info by type
router.get('/type/:type', async (req: express.Request, res: express.Response) => {
  try {
    const { type } = req.params;

    if (!['AADHAAR_LINKED', 'DBT_ENABLED', 'BOTH'].includes(type)) {
      return res.status(400).json({ error: 'Invalid banking type' });
    }

    const bankingInfo = await prisma.bankingInfo.findMany({
      where: {
        type: type as any,
        isActive: true
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({ bankingInfo });
  } catch (error) {
    console.error('Get banking info by type error:', error);
    res.status(500).json({ error: 'Failed to fetch banking information' });
  }
});

// Get comparison data
router.get('/comparison/aadhaar-vs-dbt', async (req: express.Request, res: express.Response) => {
  try {
    const [aadhaarInfo, dbtInfo] = await Promise.all([
      prisma.bankingInfo.findMany({
        where: {
          type: 'AADHAAR_LINKED',
          isActive: true
        }
      }),
      prisma.bankingInfo.findMany({
        where: {
          type: 'DBT_ENABLED',
          isActive: true
        }
      })
    ]);

    res.json({
      aadhaarLinked: aadhaarInfo,
      dbtEnabled: dbtInfo
    });
  } catch (error) {
    console.error('Get comparison error:', error);
    res.status(500).json({ error: 'Failed to fetch comparison data' });
  }
});

export default router;
