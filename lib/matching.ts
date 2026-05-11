import { db } from '@/lib/db';

/**
 * Find potential trade matches for a user.
 * A match exists when:
 * - User A has stickers marked for trade that User B wants (in Wishlist)
 * - User B has stickers marked for trade that User A wants (in Wishlist)
 */
export async function findMatches(userId: string) {
  // Get user's stickers marked for trade
  const userForTrade = await db.userSticker.findMany({
    where: { userId, isForTrade: true },
    select: { stickerId: true },
  });
  const userForTradeIds = new Set(userForTrade.map((u) => u.stickerId));

  // Get user's wishlist (falta)
  const userWishlist = await db.wishlist.findMany({
    where: { userId },
    select: { stickerId: true },
  });
  const userWantIds = new Set(userWishlist.map((w) => w.stickerId));

  // Find all users with stickers for trade who also have a wishlist
  const otherUsersWithTrade = await db.userSticker.findMany({
    where: { isForTrade: true, userId: { not: userId } },
    distinct: ['userId'],
    select: { userId: true },
  });

  const matchedUsers: string[] = [];

  for (const { userId: otherUserId } of otherUsersWithTrade) {
    // Get stickers other user has for trade
    const otherForTrade = await db.userSticker.findMany({
      where: { userId: otherUserId, isForTrade: true },
      select: { stickerId: true },
    });
    const otherForTradeIds = new Set(otherForTrade.map((u) => u.stickerId));

    // Get stickers other user wants (wishlist)
    const otherWishlist = await db.wishlist.findMany({
      where: { userId: otherUserId },
      select: { stickerId: true },
    });
    const otherWantIds = new Set(otherWishlist.map((w) => w.stickerId));

    // Check conditions:
    // 1. User has stickers for trade that other user wants
    const userHasWhatOtherWants = Array.from(userForTradeIds).some((id) =>
      otherWantIds.has(id)
    );

    // 2. Other user has stickers for trade that user wants
    const otherHasWhatUserWants = Array.from(otherForTradeIds).some((id) =>
      userWantIds.has(id)
    );

    if (userHasWhatOtherWants && otherHasWhatUserWants) {
      matchedUsers.push(otherUserId);
    }
  }

  // Create or update Match records
  for (const matchedUserId of matchedUsers) {
    const [userAId, userBId] =
      userId < matchedUserId
        ? [userId, matchedUserId]
        : [matchedUserId, userId];

    await db.match.upsert({
      where: { userAId_userBId: { userAId, userBId } },
      create: { userAId, userBId, status: 'ACTIVE' },
      update: { status: 'ACTIVE' },
    });
  }

  return matchedUsers;
}

/**
 * Get preview data for a match (what stickers would exchange)
 */
export async function getMatchPreview(userAId: string, userBId: string) {
  // A's stickers for trade that B doesn't own
  const aCanGive = await db.userSticker.findMany({
    where: { userId: userAId, isForTrade: true },
    include: { sticker: true },
  });

  const bOwnIds = new Set(
    (await db.userSticker.findMany({ where: { userId: userBId }, select: { stickerId: true } })).map(
      (u) => u.stickerId
    )
  );

  const aOffering = aCanGive.filter((u) => !bOwnIds.has(u.stickerId));

  // B's stickers for trade that A doesn't own
  const bCanGive = await db.userSticker.findMany({
    where: { userId: userBId, isForTrade: true },
    include: { sticker: true },
  });

  const aOwnIds = new Set(
    (await db.userSticker.findMany({ where: { userId: userAId }, select: { stickerId: true } })).map(
      (u) => u.stickerId
    )
  );

  const bOffering = bCanGive.filter((u) => !aOwnIds.has(u.stickerId));

  return { aOffering, bOffering };
}
