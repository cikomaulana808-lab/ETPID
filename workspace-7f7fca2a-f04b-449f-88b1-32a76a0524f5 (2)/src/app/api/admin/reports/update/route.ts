import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { reportId, status } = await request.json();

    if (!reportId || !status) {
      return NextResponse.json(
        { error: 'Report ID and status are required' },
        { status: 400 }
      );
    }

    // Get the current report
    const currentReport = await db.report.findUnique({
      where: { id: reportId },
      include: { user: true }
    });

    if (!currentReport) {
      return NextResponse.json(
        { error: 'Report not found' },
        { status: 404 }
      );
    }

    // Update report status
    const updatedReport = await db.report.update({
      where: { id: reportId },
      data: { status }
    });

    // If report is approved, add 100 points to user
    if (status === 'APPROVED' && currentReport.status !== 'APPROVED') {
      await db.user.update({
        where: { id: currentReport.userId },
        data: {
          points: {
            increment: 100
          }
        }
      });
    }

    return NextResponse.json({
      message: 'Report updated successfully',
      report: updatedReport
    });
  } catch (error) {
    console.error('Update report error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat update laporan' },
      { status: 500 }
    );
  }
}