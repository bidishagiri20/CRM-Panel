import { NextResponse } from 'next/server';
import { comparePassword, signToken, setTokenCookie } from '@/lib/auth';
import { getUserByEmail } from '@/lib/db';
import { loginSchema } from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      const message = (parsed.error as any).issues?.[0]?.message || (parsed.error as any).errors?.[0]?.message || 'Validation failed';
      return NextResponse.json(
        { error: message },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const user = getUserByEmail(email);
    if (!user || !comparePassword(password, user.password_hash)) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const token = signToken(user.id, user.email);

    const response = NextResponse.json(
      { user: { id: user.id, email: user.email } },
      { status: 200 }
    );
    response.headers.set('Set-Cookie', setTokenCookie(token));

    return response;
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}
