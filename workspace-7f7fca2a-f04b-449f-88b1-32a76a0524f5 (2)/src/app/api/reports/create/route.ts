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

    const { title, description, location, evidence } = await request.json();

    if (!title || !description) {
      return NextResponse.json(
        { error: 'Judul dan deskripsi harus diisi' },
        { status: 400 }
      );
    }

    // Create report
    const report = await db.report.create({
      data: {
        title,
        description,
        location: location || null,
        evidence: evidence || null,
        userId: user.id,
        status: 'PENDING'
      }
    });

    return NextResponse.json({
      message: 'Laporan berhasil dibuat',
      report
    });
  } catch (error) {
    console.error('Create report error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat membuat laporan' },
      { status: 500 }
    );
  }
}