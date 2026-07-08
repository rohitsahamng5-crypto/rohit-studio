import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Photo from '@/models/Photo';
import cloudinary from '@/lib/cloudinary';

// DELETE /api/photos/[id] — remove from Cloudinary and MongoDB
export async function DELETE(request, { params }) {
  try {
    const { checkAuth } = await import('@/lib/auth-check');
    const isAuthed = await checkAuth();
    if (!isAuthed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await connectDB();

    const photo = await Photo.findById(id);
    if (!photo) {
      return NextResponse.json({ error: 'Photo not found.' }, { status: 404 });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(photo.cloudinaryId);

    // Delete from MongoDB
    await Photo.findByIdAndDelete(id);

    return NextResponse.json({ success: true, message: 'Photo deleted.' });
  } catch (error) {
    console.error('Photo DELETE error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/photos/[id] — update photo metadata
export async function PATCH(request, { params }) {
  try {
    const { checkAuth } = await import('@/lib/auth-check');
    const isAuthed = await checkAuth();
    if (!isAuthed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { title, subtitle, category, featured, order } = body;

    await connectDB();
    const photo = await Photo.findByIdAndUpdate(
      id,
      { title, subtitle, category, featured, order },
      { new: true, runValidators: true }
    );

    if (!photo) {
      return NextResponse.json({ error: 'Photo not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, photo });
  } catch (error) {
    console.error('Photo PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
