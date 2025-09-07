-- CreateTable
CREATE TABLE "aadhaar_details" (
    "id" TEXT NOT NULL,
    "aadhaarNumber" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "dateOfBirth" TEXT NOT NULL,
    "mobileNumber" TEXT NOT NULL,
    "bankAccount" TEXT,
    "isDBTEnabled" BOOLEAN NOT NULL DEFAULT false,
    "bankName" TEXT,
    "accountType" TEXT,
    "seedingDate" TIMESTAMP(3),
    "lastUpdated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "aadhaar_details_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "aadhaar_details_aadhaarNumber_key" ON "aadhaar_details"("aadhaarNumber");
