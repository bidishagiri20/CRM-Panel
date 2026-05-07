import { NextResponse } from 'next/server';
import { hashPassword, signToken, setTokenCookie } from '@/lib/auth';
import { createUser, getUserByEmail } from '@/lib/db';
import { registerSchema } from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const message = (parsed.error as any).issues?.[0]?.message || (parsed.error as any).errors?.[0]?.message || 'Validation failed';
      return NextResponse.json(
        { error: message },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const existing = getUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 }
      );
    }

    const user = createUser({
      id: crypto.randomUUID(),
      email: email.toLowerCase(),
      password_hash: hashPassword(password),
      created_at: new Date().toISOString(),
    });

    const token = signToken(user.id, user.email);

    const response = NextResponse.json(
      { user: { id: user.id, email: user.email } },
      { status: 201 }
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
