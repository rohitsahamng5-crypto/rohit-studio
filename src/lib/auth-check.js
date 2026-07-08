import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function checkAuth() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('admin_session');
  
  if (!sessionCookie) return false;
  
  const payload = verifyToken(sessionCookie.value);
  return payload && payload.role === 'admin';
}
