-- CreateEnum
CREATE TYPE "CaptainCity" AS ENUM ('PUNE', 'MUMBAI', 'OTHER');

-- CreateEnum
CREATE TYPE "CaptainReach" AS ENUM ('UNDER_100', 'FROM_100_TO_300', 'FROM_300_TO_500', 'OVER_500');

-- CreateEnum
CREATE TYPE "CaptainHours" AS ENUM ('H2_4', 'H4_6', 'H6_PLUS');

-- CreateTable
CREATE TABLE "CampusCaptainApplication" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "collegeName" TEXT NOT NULL,
    "courseAndYear" TEXT NOT NULL,
    "city" "CaptainCity" NOT NULL,
    "whatsapp" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "instagram" TEXT,
    "clubs" TEXT,
    "studentsReach" "CaptainReach" NOT NULL,
    "organisedBefore" TEXT,
    "tripInterests" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "hoursPerWeek" "CaptainHours" NOT NULL,
    "whyCaptain" TEXT NOT NULL,
    "agreedGuidelines" BOOLEAN NOT NULL DEFAULT false,
    "status" "ApplicationStatus" NOT NULL DEFAULT 'SUBMITTED',
    "emailStatus" "EmailStatus" NOT NULL DEFAULT 'PENDING',
    "emailError" TEXT,
    "emailSentAt" TIMESTAMP(3),
    "ipHash" TEXT,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CampusCaptainApplication_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CampusCaptainApplication_email_idx" ON "CampusCaptainApplication"("email");
CREATE INDEX "CampusCaptainApplication_status_idx" ON "CampusCaptainApplication"("status");
CREATE INDEX "CampusCaptainApplication_submittedAt_idx" ON "CampusCaptainApplication"("submittedAt");
CREATE INDEX "CampusCaptainApplication_ipHash_submittedAt_idx" ON "CampusCaptainApplication"("ipHash", "submittedAt");
