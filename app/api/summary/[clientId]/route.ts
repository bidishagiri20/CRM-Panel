import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { getClientById, getTemplateByUserId } from '@/lib/db';

export async function GET(request: Request, { params }: { params: Promise<{ clientId: string }> }) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { clientId } = await params;
  const client = getClientById(clientId);

  if (!client || client.user_id !== user.id) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const template = getTemplateByUserId(user.id);

  return NextResponse.json({
    client,
    template: template || null,
  });
}
