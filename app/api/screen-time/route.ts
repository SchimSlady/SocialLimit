import { NextResponse } from 'next/server';

// This will store the current status in memory
// In production, you'd use a database like PostgreSQL or Redis
let screenTimeData = {
  totalMinutes: 0,
  isLocked: false,
  lastUpdate: new Date(),
  unlockToken: null as string | null,
};

// POST /api/screen-time - Python app sends screen time data
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { minutes, deviceId } = body;

    screenTimeData.totalMinutes = minutes;
    screenTimeData.lastUpdate = new Date();

    // Check if limit exceeded (e.g., 120 minutes = 2 hours)
    const LIMIT_MINUTES = 120;
    
    if (minutes >= LIMIT_MINUTES && !screenTimeData.isLocked) {
      screenTimeData.isLocked = true;
      
      // TODO: Send email to the other person
      // We'll implement this in the next step
      console.log('Screen time limit reached! Sending email...');
    }

    return NextResponse.json({
      success: true,
      isLocked: screenTimeData.isLocked,
      unlockToken: screenTimeData.unlockToken,
    });
  } catch (error) {
    console.error('Error processing screen time:', error);
    return NextResponse.json(
      { error: 'Failed to process screen time data' },
      { status: 500 }
    );
  }
}

// GET /api/screen-time - Check current status
export async function GET() {
  return NextResponse.json({
    totalMinutes: screenTimeData.totalMinutes,
    isLocked: screenTimeData.isLocked,
    lastUpdate: screenTimeData.lastUpdate,
  });
}