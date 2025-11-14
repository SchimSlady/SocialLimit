import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Import the shared data (in production, use a database)
// For now, we'll use a simple module-level store
const store = {
  isLocked: false,
  unlockToken: null as string | null,
};

// POST /api/unlock - Generate unlock token and send email
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, token } = body;

    if (action === 'request') {
      // Generate a unique unlock token
      const unlockToken = crypto.randomBytes(32).toString('hex');
      store.unlockToken = unlockToken;
      store.isLocked = false;

      // TODO: Here you would send an email notification
      // that the screen has been unlocked
      
      return NextResponse.json({
        success: true,
        message: 'Screen unlocked successfully',
      });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error unlocking:', error);
    return NextResponse.json(
      { error: 'Failed to unlock' },
      { status: 500 }
    );
  }
}

// GET /api/unlock/status - Python app checks if unlocked
export async function GET() {
  return NextResponse.json({
    isLocked: store.isLocked,
    canUnlock: !store.isLocked,
  });
}