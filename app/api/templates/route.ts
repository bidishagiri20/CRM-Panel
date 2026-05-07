import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { getTemplateByUserId, upsertTemplate } from '@/lib/db';
import { templateSchema } from '@/lib/validation';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const template = getTemplateByUserId(user.id);
  return NextResponse.json(template || null);
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = templateSchema.safeParse(body);

    if (!parsed.success) {
      const message = (parsed.error as any).issues?.[0]?.message || (parsed.error as any).errors?.[0]?.message || 'Validation failed';
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const existing = getTemplateByUserId(user.id);
    const template = upsertTemplate({
      id: existing?.id || crypto.randomUUID(),
      user_id: user.id,
      specialization: parsed.data.specialization,
      work_style: parsed.data.workStyle,
      default_sections: parsed.data.defaultSections,
      created_at: existing?.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json(template);
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
