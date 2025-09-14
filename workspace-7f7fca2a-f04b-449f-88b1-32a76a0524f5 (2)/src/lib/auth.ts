import { cookies } from 'next/headers';
import { db } from '@/lib/db';

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get('user');

    if (!userCookie) {
      return null;
    }

    const userData = JSON.parse(userCookie.value);
    
    // Get fresh user data from database
    const user = await db.user.findUnique({
      where: { id: userData.id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        points: true,
        createdAt: true,
        updatedAt: true
      }
    });

    return user;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
}