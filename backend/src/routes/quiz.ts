import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get quiz questions
router.get('/', async (req: express.Request, res: express.Response) => {
  try {
    const quizData = {
      "quiz": {
        "title": "DBT Scholarship Awareness Quiz",
        "questions": [
          {
            "id": 1,
            "question_text": "What is the primary purpose of the Direct Benefit Transfer (DBT) system for scholarships?",
            "hint": "Think about the name 'Direct Benefit Transfer' and what it implies about the flow of money.",
            "options": [
              {
                "text": "To create a national database of all students.",
                "is_correct": false,
                "explanation": "While data is collected, the main goal of DBT is the transfer of funds, not just data collection."
              },
              {
                "text": "To transfer scholarship funds directly into a student's bank account, reducing delays and corruption.",
                "is_correct": true,
                "explanation": "This aligns with the core objective of DBT, which is to ensure efficient and transparent delivery of subsidies and benefits."
              },
              {
                "text": "To encourage all students to link their Aadhaar card to their school ID.",
                "is_correct": false,
                "explanation": "Aadhaar is a part of the process, but linking it to a school ID is not the primary function of the DBT system."
              },
              {
                "text": "To allow the government to monitor student spending.",
                "is_correct": false,
                "explanation": "The DBT system is designed to transfer funds, not to track how they are spent by the recipient."
              }
            ]
          },
          {
            "id": 2,
            "question_text": "For a bank account to be 'DBT-enabled', it must be:",
            "hint": "The process involves a specific national payment network to route the funds.",
            "options": [
              {
                "text": "Linked to a student's mobile number.",
                "is_correct": false,
                "explanation": "Linking a mobile number is good for alerts but doesn't enable the account for DBT payments."
              },
              {
                "text": "Opened at a nationalized bank.",
                "is_correct": false,
                "explanation": "DBT works with many types of banks, not just nationalized ones, as long as they are part of the system."
              },
              {
                "text": "Aadhaar-seeded and mapped via NPCI.",
                "is_correct": true,
                "explanation": "This is the crucial step where the account is specifically designated to receive government funds through the NPCI network."
              },
              {
                "text": "Simply have the student's Aadhaar card photocopied in the bank's file.",
                "is_correct": false,
                "explanation": "Having a photocopy on file is not the same as the electronic mapping required for the system to work."
              }
            ]
          },
          {
            "id": 3,
            "question_text": "Why might a scholarship payment fail even if a student's Aadhaar is 'linked' to their bank account?",
            "hint": "Consider the difference between using Aadhaar for proving your identity versus using it to receive money.",
            "options": [
              {
                "text": "The student's name on Aadhaar and the bank account must be identical.",
                "is_correct": false,
                "explanation": "While name matching is important, the primary reason for failure in this context relates to the type of linking."
              },
              {
                "text": "The account is linked for identification but not 'seeded' for receiving DBT funds.",
                "is_correct": true,
                "explanation": "This identifies the core issue: a simple link for KYC is different from the specific seeding needed for DBT."
              },
              {
                "text": "The bank is located in a rural area.",
                "is_correct": false,
                "explanation": "The location of the bank does not determine its ability to receive DBT payments."
              },
              {
                "text": "The scholarship amount is too high.",
                "is_correct": false,
                "explanation": "The amount of the scholarship does not typically cause this type of technical failure."
              }
            ]
          },
          {
            "id": 4,
            "question_text": "Which organization is central to mapping Aadhaar numbers with bank accounts for DBT payments?",
            "hint": "This organization manages many of India's digital payment systems, like UPI.",
            "options": [
              {
                "text": "Reserve Bank of India (RBI)",
                "is_correct": false,
                "explanation": "The RBI is the central bank and regulator, but another organization handles the retail payment infrastructure."
              },
              {
                "text": "Unique Identification Authority of India (UIDAI)",
                "is_correct": false,
                "explanation": "UIDAI issues Aadhaar numbers but does not manage the payment mapping system between banks."
              },
              {
                "text": "Ministry of Education",
                "is_correct": false,
                "explanation": "The Ministry of Education oversees scholarships but relies on a financial-technical body for payment processing."
              },
              {
                "text": "National Payments Corporation of India (NPCI)",
                "is_correct": true,
                "explanation": "NPCI manages the Aadhaar Payments Bridge (APB) System, which routes DBT payments to the correct seeded account."
              }
            ]
          },
          {
            "id": 5,
            "question_text": "True or False: If you have multiple bank accounts linked to your Aadhaar, the scholarship money will go to all of them.",
            "hint": "The system is designed to send one payment to one specific destination.",
            "options": [
              {
                "text": "True",
                "is_correct": false,
                "explanation": "DBT payments are designed to go to a single, designated account."
              },
              {
                "text": "False",
                "is_correct": true,
                "explanation": "The funds are sent only to the one account that has been most recently 'seeded' or mapped in the NPCI database for receiving DBT."
              }
            ]
          },
          {
            "id": 6,
            "question_text": "What is the 'NPCI mapper' responsible for?",
            "hint": "Think of it as a digital address book that connects your Aadhaar to your bank account for payments.",
            "options": [
              {
                "text": "Creating new Aadhaar cards for students.",
                "is_correct": false,
                "explanation": "This is the responsibility of UIDAI, not the NPCI mapper."
              },
              {
                "text": "Approving scholarship applications.",
                "is_correct": false,
                "explanation": "Scholarship approval is done by the respective government department or ministry."
              },
              {
                "text": "Maintaining a repository of which Aadhaar is linked to which specific bank account for DBT.",
                "is_correct": true,
                "explanation": "This is the core function of the mapper; it acts as a central directory for routing payments."
              },
              {
                "text": "Sending SMS alerts to students.",
                "is_correct": false,
                "explanation": "While alerts are part of the broader system, the mapper's job is specifically about data routing."
              }
            ]
          },
          {
            "id": 7,
            "question_text": "If your scholarship payment has failed, what is the most important status to check first?",
            "hint": "Focus on the technical connection between your identity and your bank account.",
            "options": [
              {
                "text": "Your college attendance record.",
                "is_correct": false,
                "explanation": "While attendance might be an eligibility criterion, it's not the first technical point to check for a payment failure."
              },
              {
                "text": "Your Aadhaar-bank account seeding status on the NPCI mapper.",
                "is_correct": true,
                "explanation": "This is the most common technical failure point and will confirm if the payment had a valid destination."
              },
              {
                "text": "The bank's current interest rate.",
                "is_correct": false,
                "explanation": "Interest rates are unrelated to the successful transfer of DBT funds."
              },
              {
                "text": "Your email address linked to the scholarship portal.",
                "is_correct": false,
                "explanation": "A correct email is important for communication, but it won't cause the payment itself to fail."
              }
            ]
          },
          {
            "id": 8,
            "question_text": "To get your account properly seeded for DBT, you should:",
            "hint": "This action requires direct interaction with the financial institution that holds your account.",
            "options": [
              {
                "text": "Submit a form at your school or college.",
                "is_correct": false,
                "explanation": "Your school manages the application, but the bank manages the account seeding process."
              },
              {
                "text": "Call the scholarship helpline.",
                "is_correct": false,
                "explanation": "The helpline can provide information, but they cannot perform the seeding action on your bank account."
              },
              {
                "text": "Visit your bank branch and submit the specific consent form for Aadhaar seeding.",
                "is_correct": true,
                "explanation": "This action must be performed by the bank, as they need your explicit consent to map your account for DBT."
              },
              {
                "text": "Update your address on your Aadhaar card.",
                "is_correct": false,
                "explanation": "Your address information, while important, is separate from the bank account seeding process."
              }
            ]
          },
          {
            "id": 9,
            "question_text": "The primary benefit of having a correctly DBT-enabled account is:",
            "hint": "How does this system improve the speed and reliability of receiving your money?",
            "options": [
              {
                "text": "You get a higher interest rate on your savings.",
                "is_correct": false,
                "explanation": "DBT-enablement does not affect the interest rates offered by your bank."
              },
              {
                "text": "You no longer need to visit the bank.",
                "is_correct": false,
                "explanation": "While it reduces some interactions, you may still need to visit the bank for other services."
              },
              {
                "text": "You get a special bank account number.",
                "is_correct": false,
                "explanation": "Your bank account number remains the same; it's the mapping in the background that changes."
              },
              {
                "text": "Timely and successful credit of scholarship funds without manual intervention.",
                "is_correct": true,
                "explanation": "This captures the essence of the system: seamless, automated, and reliable transfer of benefits."
              }
            ]
          },
          {
            "id": 10,
            "question_text": "What does 'seeding' mean in the context of Aadhaar and bank accounts?",
            "hint": "It's about designating one account out of potentially many for a very specific purpose.",
            "options": [
              {
                "text": "Planting a new idea for a scholarship scheme.",
                "is_correct": false,
                "explanation": "This is a literal interpretation of the word and is not related to the technical banking process."
              },
              {
                "text": "Connecting an Aadhaar number to a specific bank account so it can be used as the primary account for receiving government funds.",
                "is_correct": true,
                "explanation": "This accurately describes the process of creating a pathway for DBT funds to a designated account."
              },
              {
                "text": "The initial deposit of money to open a new bank account.",
                "is_correct": false,
                "explanation": "The initial deposit is known as seed money, but in this context, 'seeding' refers to a linking process."
              },
              {
                "text": "Linking your Aadhaar to your social media profiles.",
                "is_correct": false,
                "explanation": "Aadhaar seeding is strictly a financial process and has no connection to social media."
              }
            ]
          }
        ]
      }
    };

    res.json(quizData);
  } catch (error) {
    console.error('Get quiz error:', error);
    res.status(500).json({ error: 'Failed to fetch quiz' });
  }
});

// Submit quiz results
router.post('/submit', async (req: express.Request, res: express.Response) => {
  try {
    const { answers, score, totalQuestions } = req.body;

    // Calculate percentage
    const percentage = Math.round((score / totalQuestions) * 100);

    // Determine grade
    let grade = '';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';
    else if (percentage >= 50) grade = 'D';
    else grade = 'F';

    res.json({
      message: 'Quiz submitted successfully',
      result: {
        score,
        totalQuestions,
        percentage,
        grade,
        answers
      }
    });
  } catch (error) {
    console.error('Submit quiz error:', error);
    res.status(500).json({ error: 'Failed to submit quiz' });
  }
});

export default router;
