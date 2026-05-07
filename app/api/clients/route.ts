import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { createClient, getClientsByUserId } from '@/lib/db';
import { clientSchema } from '@/lib/validation';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const clients = getClientsByUserId(user.id);
  return NextResponse.json(clients);
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = clientSchema.safeParse(body);

    if (!parsed.success) {
      const message = (parsed.error as any).issues?.[0]?.message || (parsed.error as any).errors?.[0]?.message || 'Validation failed';
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const client = createClient({
      id: crypto.randomUUID(),
      user_id: user.id,
      name: parsed.data.name,
      project_summary: parsed.data.projectSummary,
      goals: parsed.data.goals,
      status: parsed.data.status,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json(client, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
