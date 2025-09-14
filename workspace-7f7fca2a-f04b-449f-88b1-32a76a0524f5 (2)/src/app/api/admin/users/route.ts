import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        points: true,
        createdAt: true
      },
      orderBy: { createdAt: 'desc' }
    });

    // Get reports count for each user
    const usersWithReportsCount = await Promise.all(
      users.map(async (user) => {
        const reportsCount = await db.report.count({
          where: { userId: user.id }
        });
        return {
          ...user,
          reportsCount
        };
      })
    );

    return NextResponse.json({
      message: 'Users retrieved successfully',
      users: usersWithReportsCount
    });
  } catch (error) {
    console.error('Get admin users error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan' },
      { status: 500 }
    );
  }
}