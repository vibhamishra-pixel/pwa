import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'], // helpful logs
});

async function main() {
  try {
    // basic health check
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ DB connection OK');

    // optional: read from your task table
    const tasks = await prisma.task.findMany();
    console.log('Found tasks:', tasks.length);
  } catch (err) {
    console.error('❌ DB connection FAILED');
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
