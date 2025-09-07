import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const diagnosticQuestions = [
  {
    questionNumber: 1,
    question: "Do you have both your Aadhaar card and a bank account?",
    yesResponse: "Great! Having both is the first step. Let's check the next requirement.",
    noResponse: "Your account is not DBT-enabled. Your next step: You need to obtain both an Aadhaar card and a bank account first.",
    nextQuestionNumber: 2
  },
  {
    questionNumber: 2,
    question: "Have you submitted a signed Aadhaar Seeding Form to your bank branch?",
    yesResponse: "Good! You've completed the seeding form submission. Let's verify the next step.",
    noResponse: "Your account is not DBT-enabled. Your next step: You need to fill out and submit the Aadhaar Seeding Form to your bank.",
    nextQuestionNumber: 3
  },
  {
    questionNumber: 3,
    question: "Did you receive a confirmation SMS from your bank after submitting the form?",
    yesResponse: "Excellent! You received confirmation. Let's check if your details match correctly.",
    noResponse: "Your account may not be DBT-enabled. Your next step: You should visit your bank to check the status or resubmit the form.",
    nextQuestionNumber: 4
  },
  {
    questionNumber: 4,
    question: "Do your name and date of birth match exactly on your Aadhaar card and your bank account records?",
    yesResponse: "Perfect! Your details match. Let's verify your mobile number.",
    noResponse: "This is a common reason for failure. Your next step: You need to get your name or date of birth corrected on either your Aadhaar card or your bank account records to ensure they match exactly.",
    nextQuestionNumber: 5
  },
  {
    questionNumber: 5,
    question: "Is the mobile number linked to your Aadhaar card active and with you right now?",
    yesResponse: "Great! Your mobile number is active. Let's check if you've submitted forms to multiple banks.",
    noResponse: "This can prevent the process from being completed. Your next step: You need to get your mobile number updated at an Aadhaar Seva Kendra.",
    nextQuestionNumber: 6
  },
  {
    questionNumber: 6,
    question: "Have you submitted the seeding form to more than one bank?",
    yesResponse: "This can cause issues. Your next step: The most recently submitted form will be the active one. You should confirm the status with that specific bank.",
    noResponse: "Good! You've only submitted to one bank. Let's do a final verification.",
    nextQuestionNumber: 7
  },
  {
    questionNumber: 7,
    question: "Have you checked your Aadhaar-bank account seeding status on the official UIDAI website?",
    yesResponse: "Perfect! You've completed all verification steps. Your account should be DBT-enabled. If you're still experiencing issues, please contact your bank for further assistance.",
    noResponse: "Your next step: You should use this official online tool to get a final confirmation.",
    nextQuestionNumber: null
  }
];

async function seedDiagnosticQuestions() {
  try {
    console.log('Seeding DBT diagnostic questions...');

    // Clear existing questions
    await prisma.dBTDiagnosticQuestion.deleteMany({});

    // Insert new questions
    for (const question of diagnosticQuestions) {
      await prisma.dBTDiagnosticQuestion.create({
        data: question
      });
    }

    console.log('✅ DBT diagnostic questions seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding diagnostic questions:', error);
  }
}

async function main() {
  await seedDiagnosticQuestions();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
