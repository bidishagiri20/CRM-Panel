// @ts-ignore - cookies works at runtime in Next.js App Router
import { cookies } from 'next/headers';
import { verifyToken } from './auth';
import { getUserById } from './db';

export async function getCurrentUser() {
  // @ts-ignore
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return null;

  const decoded = verifyToken(token);
  if (!decoded) return null;

  const user = getUserById(decoded.userId);
  if (!user) return null;

  return { id: user.id, email: user.email };
}
