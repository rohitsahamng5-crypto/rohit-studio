import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Photo from '@/models/Photo';
import cloudinary from '@/lib/cloudinary';

// GET /api/photos — list all photos, optionally filter by ?category=Wedding
export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const query = category && category !== 'All' ? { category } : {};
    const photos = await Photo.find(query).sort({ order: 1, createdAt: -1 });

    return NextResponse.json({ photos });
  } catch (error) {
    console.error('Photos GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/photos — upload photo to Cloudinary then save metadata to MongoDB
// Accepts multipart/form-data with fields: file, title, subtitle, category, featured
export async function POST(request) {
  try {
    const { checkAuth } = await import('@/lib/auth-check');
    const isAuthed = await checkAuth();
    if (!isAuthed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const title = formData.get('title') || 'Untitled';
    const subtitle = formData.get('subtitle') || '';
    const category = formData.get('category') || 'Wedding';
    const featured = formData.get('featured') === 'true';
    const order = parseInt(formData.get('order') || '0', 10);

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    // Convert file to base64 data URI for Cloudinary upload
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const mimeType = file.type;
    const dataURI = `data:${mimeType};base64,${base64}`;

    // Upload to Cloudinary under the rohit-studio/gallery folder
    const uploadResult = await cloudinary.uploader.upload(dataURI, {
      folder: 'rohit-studio/gallery',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    });

    // Build thumbnail URL (800px wide)
    const thumbnailUrl = cloudinary.url(uploadResult.public_id, {
      width: 800,
      crop: 'fill',
      quality: 'auto',
      fetch_format: 'auto',
    });

    // Save metadata to MongoDB
    await connectDB();
    const photo = await Photo.create({
      title,
      subtitle,
      category,
      cloudinaryId: uploadResult.public_id,
      url: uploadResult.secure_url,
      thumbnailUrl,
      width: uploadResult.width,
      height: uploadResult.height,
      featured,
      order,
    });

    return NextResponse.json({ success: true, photo }, { status: 201 });
  } catch (error) {
    console.error('Photos POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
