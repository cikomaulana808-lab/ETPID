import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { phone, points } = await request.json();

    if (!phone || !points) {
      return NextResponse.json(
        { error: 'Phone and points are required' },
        { status: 400 }
      );
    }

    if (points < 1000) {
      return NextResponse.json(
        { error: 'Minimum redeem adalah 1000 poin' },
        { status: 400 }
      );
    }

    if (points % 1000 !== 0) {
      return NextResponse.json(
        { error: 'Poin harus kelipatan 1000' },
        { status: 400 }
      );
    }

    if (user.points < points) {
      return NextResponse.json(
        { error: 'Poin tidak mencukupi' },
        { status: 400 }
      );
    }

    // Calculate amount (1000 points = 5000 pulsa)
    const amount = points * 5;

    // Create redemption
    const redemption = await db.redemption.create({
      data: {
        userId: user.id,
        points,
        amount,
        phone,
        status: 'PENDING'
      }
    });

    // Deduct points from user
    await db.user.update({
      where: { id: user.id },
      data: {
        points: {
          decrement: points
        }
      }
    });

    return NextResponse.json({
      message: 'Redeem berhasil',
      redemption
    });
  } catch (error) {
    console.error('Create redemption error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat redeem' },
      { status: 500 }
    );
  }
}