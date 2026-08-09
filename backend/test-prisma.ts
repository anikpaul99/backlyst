import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  try {
    const notifications = await prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5
    });
    console.log("Latest Notifications:", notifications);
  } catch (e) {
    console.log("DB ERROR:", e);
  }
}
main();
