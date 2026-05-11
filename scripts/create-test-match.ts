import { db } from '@/lib/db';
import { hash } from 'crypto';
import { createHash } from 'crypto';

const TEST_USER_1 = 'mejiaswj@gmail.com';
const TEST_USER_2 = 'test.user@example.com';

async function main() {
  // Get or create first user
  const user1 = await db.user.findUnique({
    where: { email: TEST_USER_1 },
  });

  if (!user1) {
    console.error(`User ${TEST_USER_1} not found. Run scripts/add-test-stickers.ts first.`);
    process.exit(1);
  }

  // Create second user
  let user2 = await db.user.findUnique({
    where: { email: TEST_USER_2 },
  });

  if (!user2) {
    user2 = await db.user.create({
      data: {
        email: TEST_USER_2,
        name: 'Test Usuario 2',
        emailVerified: new Date(),
      },
    });
    console.log(`✅ Created test user: ${TEST_USER_2}`);
  }

  // Get all stickers
  const allStickers = await db.sticker.findMany({ take: 100 });

  // Add stickers 5-25 to user2 (different range than user1 who has 1-20)
  const user2Stickers = allStickers.slice(5, 25);

  for (const sticker of user2Stickers) {
    await db.userSticker.upsert({
      where: {
        userId_stickerId: { userId: user2.id, stickerId: sticker.id },
      },
      create: {
        userId: user2.id,
        stickerId: sticker.id,
        count: 1,
        isForTrade: Math.random() > 0.4, // 60% chance
      },
      update: {},
    });
  }

  console.log(`✅ Added stickers to ${user2.email}`);

  // Find matches
  const { findMatches } = await import('@/lib/matching');
  const matches = await findMatches(user1.id);

  console.log(`✅ Found ${matches.length} match(es) for ${TEST_USER_1}`);
  if (matches.length > 0) {
    console.log(`   Matched with: ${matches.join(', ')}`);
  }
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
