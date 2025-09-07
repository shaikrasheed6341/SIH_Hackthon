import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { body, validationResult } from 'express-validator';

const router = express.Router();
const prisma = new PrismaClient();

// POST /api/aadhaar/check - Check if Aadhaar number is DBT-enabled
router.post('/check', [
  body('aadhaarNumber')
    .isLength({ min: 12, max: 12 })
    .withMessage('Aadhaar number must be exactly 12 digits')
    .isNumeric()
    .withMessage('Aadhaar number must contain only numbers')
], async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { aadhaarNumber } = req.body;

    // Find Aadhaar details in database
    const aadhaarDetails = await prisma.aadhaarDetails.findUnique({
      where: { aadhaarNumber }
    });

    if (!aadhaarDetails) {
      return res.status(404).json({
        success: false,
        message: 'Aadhaar number not found in our records',
        data: {
          aadhaarNumber,
          isDBTEnabled: false,
          status: 'Not Found'
        }
      });
    }

    // Return DBT status
    return res.json({
      success: true,
      message: aadhaarDetails.isDBTEnabled 
        ? 'Your account is DBT-enabled' 
        : 'Your account is not DBT-enabled',
      data: {
        aadhaarNumber: aadhaarDetails.aadhaarNumber,
        name: aadhaarDetails.name,
        dateOfBirth: aadhaarDetails.dateOfBirth,
        mobileNumber: aadhaarDetails.mobileNumber,
        bankAccount: aadhaarDetails.bankAccount,
        bankName: aadhaarDetails.bankName,
        accountType: aadhaarDetails.accountType,
        isDBTEnabled: aadhaarDetails.isDBTEnabled,
        seedingDate: aadhaarDetails.seedingDate,
        status: aadhaarDetails.isDBTEnabled ? 'DBT Enabled' : 'DBT Disabled'
      }
    });

  } catch (error) {
    console.error('Error checking Aadhaar:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to check Aadhaar details'
    });
  }
});

// GET /api/aadhaar/details/:aadhaarNumber - Get Aadhaar details
router.get('/details/:aadhaarNumber', async (req: Request, res: Response) => {
  try {
    const { aadhaarNumber } = req.params;

    if (!aadhaarNumber || aadhaarNumber.length !== 12 || !/^\d+$/.test(aadhaarNumber)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Aadhaar number format'
      });
    }

    const aadhaarDetails = await prisma.aadhaarDetails.findUnique({
      where: { aadhaarNumber }
    });

    if (!aadhaarDetails) {
      return res.status(404).json({
        success: false,
        message: 'Aadhaar number not found'
      });
    }

    return res.json({
      success: true,
      data: aadhaarDetails
    });

  } catch (error) {
    console.error('Error fetching Aadhaar details:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch Aadhaar details'
    });
  }
});

// GET /api/aadhaar/sample - Get sample Aadhaar numbers for testing
router.get('/sample', async (req: Request, res: Response) => {
  try {
    const sampleData = await prisma.aadhaarDetails.findMany({
      select: {
        aadhaarNumber: true,
        name: true,
        isDBTEnabled: true,
        bankName: true
      },
      take: 5
    });

    return res.json({
      success: true,
      message: 'Sample Aadhaar numbers for testing',
      data: sampleData
    });

  } catch (error) {
    console.error('Error fetching sample data:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch sample data'
    });
  }
});

export default router;
