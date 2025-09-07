import express, { Request, Response } from 'express';import { PrismaClient } from '@prisma/client';
import { body, validationResult } from 'express-validator';

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/dbt-diagnostic/questions - Get all diagnostic questions
router.get('/questions', async (req: Request, res: Response) => {
  try {
    const questions = await prisma.dBTDiagnosticQuestion.findMany({
      where: { isActive: true },
      orderBy: { questionNumber: 'asc' }
    });

    res.json({
      success: true,
      data: questions
    });
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch questions'
    });
  }
});

// GET /api/dbt-diagnostic/question/:number - Get specific question by number
router.get('/question/:number', async (req: Request, res: Response) => {
  try {
    const questionNumber = parseInt(req.params.number);
    
    const question = await prisma.dBTDiagnosticQuestion.findUnique({
      where: { questionNumber }
    });

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    return res.json({
      success: true,
      data: question
    });
  } catch (error) {
    console.error('Error fetching question:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch question'
    });
  }
});

// POST /api/dbt-diagnostic/start - Start a new diagnostic session
router.post('/start', async (req: Request, res: Response) => {
  try {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const session = await prisma.dBTDiagnosticSession.create({
      data: {
        sessionId,
        currentQuestionNumber: 1,
        responses: {}
      }
    });

    // Get first question
    const firstQuestion = await prisma.dBTDiagnosticQuestion.findUnique({
      where: { questionNumber: 1 }
    });

    res.json({
      success: true,
      data: {
        sessionId: session.sessionId,
        currentQuestion: firstQuestion,
        session: session
      }
    });
  } catch (error) {
    console.error('Error starting session:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to start diagnostic session'
    });
  }
});

// POST /api/dbt-diagnostic/answer - Submit answer and get next question/result
router.post('/answer', [
  body('sessionId').notEmpty().withMessage('Session ID is required'),
  body('questionNumber').isInt().withMessage('Question number must be an integer'),
  body('answer').isIn(['yes', 'no']).withMessage('Answer must be yes or no')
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

    const { sessionId, questionNumber, answer } = req.body;

    // Get current session
    const session = await prisma.dBTDiagnosticSession.findUnique({
      where: { sessionId }
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    // Get current question
    const question = await prisma.dBTDiagnosticQuestion.findUnique({
      where: { questionNumber }
    });

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    // Update responses
    const responses = session.responses as any;
    responses[`question_${questionNumber}`] = {
      question: question.question,
      answer: answer,
      timestamp: new Date().toISOString()
    };

    let nextQuestion = null;
    let diagnosis = null;
    let isCompleted = false;

    if (answer === 'no') {
      // Show diagnosis for "No" answer
      diagnosis = question.noResponse;
      isCompleted = true;
    } else if (answer === 'yes') {
      // Check if there's a next question
      if (question.nextQuestionNumber) {
        nextQuestion = await prisma.dBTDiagnosticQuestion.findUnique({
          where: { questionNumber: question.nextQuestionNumber }
        });
      } else {
        // No next question, show final diagnosis
        diagnosis = question.yesResponse || "Your account appears to be DBT-enabled. If you're still experiencing issues, please contact your bank for further assistance.";
        isCompleted = true;
      }
    }

    // Update session
    const updatedSession = await prisma.dBTDiagnosticSession.update({
      where: { sessionId },
      data: {
        responses,
        currentQuestionNumber: nextQuestion ? nextQuestion.questionNumber : questionNumber,
        isCompleted,
        finalDiagnosis: diagnosis
      }
    });

    return res.json({
      success: true,
      data: {
        sessionId: updatedSession.sessionId,
        currentQuestion: nextQuestion,
        diagnosis: diagnosis,
        isCompleted: isCompleted,
        nextQuestionNumber: nextQuestion ? nextQuestion.questionNumber : null
      }
    });

  } catch (error) {
    console.error('Error processing answer:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to process answer'
    });
  }
});

// GET /api/dbt-diagnostic/session/:sessionId - Get session details
router.get('/session/:sessionId', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = await prisma.dBTDiagnosticSession.findUnique({
      where: { sessionId }
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    return res.json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch session'
    });
  }
});

export default router;
