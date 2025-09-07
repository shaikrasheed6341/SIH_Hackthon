import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const dummyAadhaarData = [
  {
    aadhaarNumber: "123456789012",
    name: "Rajesh Kumar",
    dateOfBirth: "15-03-1990",
    mobileNumber: "9876543210",
    bankAccount: "1234567890123456",
    isDBTEnabled: true,
    bankName: "State Bank of India",
    accountType: "Savings",
    seedingDate: new Date("2023-01-15")
  },
  {
    aadhaarNumber: "234567890123",
    name: "Priya Sharma",
    dateOfBirth: "22-07-1985",
    mobileNumber: "8765432109",
    bankAccount: "2345678901234567",
    isDBTEnabled: true,
    bankName: "HDFC Bank",
    accountType: "Current",
    seedingDate: new Date("2023-02-20")
  },
  {
    aadhaarNumber: "345678901234",
    name: "Amit Singh",
    dateOfBirth: "10-12-1992",
    mobileNumber: "7654321098",
    bankAccount: "3456789012345678",
    isDBTEnabled: false,
    bankName: "ICICI Bank",
    accountType: "Savings",
    seedingDate: null
  },
  {
    aadhaarNumber: "456789012345",
    name: "Sunita Patel",
    dateOfBirth: "05-09-1988",
    mobileNumber: "6543210987",
    bankAccount: "4567890123456789",
    isDBTEnabled: true,
    bankName: "Axis Bank",
    accountType: "Savings",
    seedingDate: new Date("2023-03-10")
  },
  {
    aadhaarNumber: "567890123456",
    name: "Vikram Reddy",
    dateOfBirth: "18-11-1995",
    mobileNumber: "5432109876",
    bankAccount: "5678901234567890",
    isDBTEnabled: false,
    bankName: "Kotak Mahindra Bank",
    accountType: "Savings",
    seedingDate: null
  }
];

async function seedAadhaarDetails() {
  try {
    console.log('Seeding Aadhaar details...');

    // Clear existing data
    await prisma.aadhaarDetails.deleteMany({});

    // Insert dummy data
    for (const data of dummyAadhaarData) {
      await prisma.aadhaarDetails.create({
        data: data
      });
    }

    console.log('✅ Aadhaar details seeded successfully!');
    console.log('📊 Sample Aadhaar numbers for testing:');
    dummyAadhaarData.forEach((data, index) => {
      console.log(`${index + 1}. ${data.aadhaarNumber} - ${data.name} (DBT: ${data.isDBTEnabled ? 'Enabled' : 'Disabled'})`);
    });
  } catch (error) {
    console.error('❌ Error seeding Aadhaar details:', error);
  }
}

async function main() {
  await seedAadhaarDetails();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
