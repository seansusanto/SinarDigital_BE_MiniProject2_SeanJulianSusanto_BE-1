import { PrismaClient } from '@prisma/client';

// Prisma v7 reads DATABASE_URL from prisma.config.ts (which loads from .env)
const prisma = new PrismaClient();

export default prisma;
