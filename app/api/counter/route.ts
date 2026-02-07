import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { amount } = await request.json();
    // Your counter logic here
    const newAmount = amount + 1; // Example increment
    
    return NextResponse.json({ data: newAmount });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}