import { db } from '@/lib/db';

// Hardcoded test user email — change to match your login
const TEST_EMAIL = 'mejiaswj@gmail.com';

async function main() {
  const user = await db.user.findUnique({ where: { email: TEST_EMAIL } });
  if (!user) {
    console.error(`User with email ${TEST_EMAIL} not found`);
    process.exit(1);
  }

  // Get first 20 stickers
  const stickers = await db.sticker.findMany({ take: 20 });

  // Add them to user's collection
  for (const sticker of stickers) {
    await db.userSticker.upsert({
      where: {
        userId_stickerId: { userId: user.id, stickerId: sticker.id },
      },
      update: { count: { increment: 1 } },
      create: {
        userId: user.id,
        stickerId: sticker.id,
        count: 1,
        isForTrade: Math.random() > 0.5, // Random "for trade" status
      },
    });
  }

  console.log(`✅ Added 20 stickers to ${user.email}'s album`);
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
