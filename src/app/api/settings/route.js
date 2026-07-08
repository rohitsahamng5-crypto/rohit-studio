import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Settings from '@/models/Settings';

// GET /api/settings — return site settings
export async function GET() {
  try {
    await connectDB();
    const settings = await Settings.getSingleton();
    return NextResponse.json({ settings });
  } catch (error) {
    console.error('Settings GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/settings — update site settings
export async function PUT(request) {
  try {
    const { checkAuth } = await import('@/lib/auth-check');
    const isAuthed = await checkAuth();
    if (!isAuthed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    const allowedFields = [
      'studioName', 'tagline', 'address', 'phone', 'email',
      'instagram', 'facebook', 'whatsapp', 'workingHours',
      'notificationEmail', 'metaDescription',
    ];

    // Only allow known fields
    const update = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) update[key] = body[key];
    }

    await connectDB();
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create(update);
    } else {
      Object.assign(settings, update);
      await settings.save();
    }

    return NextResponse.json({ success: true, settings });
  } catch (error) {
    console.error('Settings PUT error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
