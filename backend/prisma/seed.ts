import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@aadhaardbt.com' },
    update: {},
    create: {
      email: 'admin@aadhaardbt.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN'
    }
  });

  // Create sample FAQs
  const faqs = await Promise.all([
    prisma.fAQ.upsert({
      where: { id: 'faq-1' },
      update: {},
      create: {
        id: 'faq-1',
        question: 'What is the difference between Aadhaar-linked and DBT-enabled accounts?',
        answer: 'Aadhaar-linked accounts are connected to your Aadhaar number for identity verification, while DBT-enabled accounts can receive direct benefit transfers from government schemes.',
        category: 'General'
      }
    }),
    prisma.fAQ.upsert({
      where: { id: 'faq-2' },
      update: {},
      create: {
        id: 'faq-2',
        question: 'Are both types of accounts secure?',
        answer: 'Yes, both account types offer enhanced security through Aadhaar authentication, but DBT-enabled accounts have additional verification layers for government transfers.',
        category: 'Security'
      }
    }),
    prisma.fAQ.upsert({
      where: { id: 'faq-3' },
      update: {},
      create: {
        id: 'faq-3',
        question: 'Can I convert my regular account to DBT-enabled?',
        answer: 'Yes, you can link your existing bank account with Aadhaar and enable DBT features by visiting your bank branch or using online banking services.',
        category: 'Account Management'
      }
    }),
    prisma.fAQ.upsert({
      where: { id: 'faq-4' },
      update: {},
      create: {
        id: 'faq-4',
        question: 'What government schemes use DBT?',
        answer: 'DBT is used for schemes like PM-KISAN, scholarships, pension payments, and various other government benefits and subsidies.',
        category: 'Government Schemes'
      }
    }),
    prisma.fAQ.upsert({
      where: { id: 'faq-5' },
      update: {},
      create: {
        id: 'faq-5',
        question: 'Is there any additional cost for DBT-enabled accounts?',
        answer: 'No, there are no additional charges for enabling DBT features on your bank account. It\'s a free service provided by banks.',
        category: 'Costs'
      }
    })
  ]);

  // Create sample banking information
  const bankingInfo = await Promise.all([
    prisma.bankingInfo.upsert({
      where: { id: 'banking-1' },
      update: {},
      create: {
        id: 'banking-1',
        title: 'Aadhaar-Linked Account Features',
        description: 'Aadhaar-linked accounts provide enhanced security and convenience through biometric authentication.',
        type: 'AADHAAR_LINKED',
        features: [
          'Biometric authentication',
          'Enhanced security',
          'Easy identity verification',
          'Mobile banking access',
          'Digital transaction tracking'
        ]
      }
    }),
    prisma.bankingInfo.upsert({
      where: { id: 'banking-2' },
      update: {},
      create: {
        id: 'banking-2',
        title: 'DBT-Enabled Account Benefits',
        description: 'DBT-enabled accounts allow direct receipt of government benefits and subsidies.',
        type: 'DBT_ENABLED',
        features: [
          'Direct benefit transfers',
          'Government scheme integration',
          'Transparent transaction history',
          'No additional charges',
          'Real-time notifications'
        ]
      }
    }),
    prisma.bankingInfo.upsert({
      where: { id: 'banking-3' },
      update: {},
      create: {
        id: 'banking-3',
        title: 'Combined Account Advantages',
        description: 'Accounts with both Aadhaar linking and DBT enablement offer maximum benefits.',
        type: 'BOTH',
        features: [
          'Complete security features',
          'All government benefits',
          'Maximum convenience',
          'Comprehensive banking',
          'Future-ready banking'
        ]
      }
    })
  ]);

  console.log('✅ Database seeded successfully!');
  console.log(`👤 Admin user created: ${admin.email}`);
  console.log(`📋 ${faqs.length} FAQs created`);
  console.log(`🏦 ${bankingInfo.length} banking info entries created`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
