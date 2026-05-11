import { auth } from '@/lib/auth';
import { findMatches } from '@/lib/matching';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
    }

    const matchedUserIds = await findMatches(session.user.id);

    return NextResponse.json({ matchedUserIds, count: matchedUserIds.length });
  } catch (error) {
    console.error('Error finding matches:', error);
    return NextResponse.json(
      { error: 'Failed to find matches' },
      { status: 500 }
    );
  }
}
