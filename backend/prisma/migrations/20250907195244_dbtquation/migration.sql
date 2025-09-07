-- CreateTable
CREATE TABLE "dbt_diagnostic_questions" (
    "id" TEXT NOT NULL,
    "questionNumber" INTEGER NOT NULL,
    "question" TEXT NOT NULL,
    "yesResponse" TEXT,
    "noResponse" TEXT NOT NULL,
    "nextQuestionNumber" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dbt_diagnostic_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dbt_diagnostic_sessions" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "currentQuestionNumber" INTEGER NOT NULL DEFAULT 1,
    "responses" JSONB NOT NULL,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "finalDiagnosis" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dbt_diagnostic_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "dbt_diagnostic_questions_questionNumber_key" ON "dbt_diagnostic_questions"("questionNumber");

-- CreateIndex
CREATE UNIQUE INDEX "dbt_diagnostic_sessions_sessionId_key" ON "dbt_diagnostic_sessions"("sessionId");
