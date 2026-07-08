import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';
import resend from '@/lib/resend';

const EVENT_LABELS = {
  commercial: 'Commercial / Brand',
  editorial: 'Editorial / Fashion',
  portrait: 'Private Portrait',
  wedding: 'Cinematic Wedding',
  other: 'Other',
};

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, eventType, date, location, message } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    // Save to MongoDB
    await connectDB();
    const booking = await Booking.create({
      name, phone, email, eventType, date, location, message,
    });

    const eventLabel = EVENT_LABELS[eventType] || eventType;
    const formattedDate = date
      ? new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Not specified';
    const studioEmail = process.env.STUDIO_EMAIL || 'hello@rohitstudio.com';

    // Notification to studio
    await resend.emails.send({
      from: 'Rohit Studio <onboarding@resend.dev>',
      to: studioEmail,
      subject: `New Booking Request: ${eventLabel} — ${name}`,
      html: `
        <div style="font-family: Inter, sans-serif; background: #131313; color: #e5e2e1; padding: 40px; border-radius: 8px; max-width: 600px;">
          <h1 style="color: #e9c349; font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 8px;">New Booking Request</h1>
          <p style="color: #c4c7c7; margin-bottom: 32px; font-size: 13px;">Received via Rohit Studio website</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; width: 140px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Name</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;">${name}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;"><a href="mailto:${email}" style="color: #e9c349;">${email}</a></td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Phone</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;">${phone || '—'}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Event Type</td><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #e9c349; font-weight: 600;">${eventLabel}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Preferred Date</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;">${formattedDate}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Location</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;">${location || '—'}</td></tr>
            <tr><td style="padding: 12px 16px 12px 0; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; vertical-align: top;">Vision</td><td style="padding: 12px 0; line-height: 1.6;">${message ? message.replace(/\n/g, '<br>') : '—'}</td></tr>
          </table>
          <p style="margin-top: 32px; font-size: 12px; color: #8e9192;">Booking ID: ${booking._id} · Status: Pending</p>
        </div>
      `,
    });

    // Confirmation to client
    await resend.emails.send({
      from: 'Rohit Studio <onboarding@resend.dev>',
      to: email,
      subject: 'Your session request has been received — Rohit Studio',
      html: `
        <div style="font-family: Inter, sans-serif; background: #131313; color: #e5e2e1; padding: 40px; border-radius: 8px; max-width: 600px;">
          <h1 style="color: #e9c349; font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 8px;">Request Received, ${name}.</h1>
          <p style="color: #c4c7c7; line-height: 1.6; margin-bottom: 32px;">
            Thank you for choosing Rohit Studio. We have received your session request and will review your details within 24 hours.
          </p>
          <div style="background: rgba(233,195,73,0.05); border: 1px solid rgba(233,195,73,0.2); padding: 24px; margin-bottom: 32px; border-radius: 4px;">
            <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #e9c349; margin: 0 0 16px;">Your Request Summary</p>
            <table style="width: 100%;">
              <tr><td style="color: #c4c7c7; font-size: 13px; padding: 6px 0;">Event Type</td><td style="font-size: 13px; font-weight: 600; color: #e5e2e1;">${eventLabel}</td></tr>
              <tr><td style="color: #c4c7c7; font-size: 13px; padding: 6px 0;">Preferred Date</td><td style="font-size: 13px; color: #e5e2e1;">${formattedDate}</td></tr>
              <tr><td style="color: #c4c7c7; font-size: 13px; padding: 6px 0;">Location</td><td style="font-size: 13px; color: #e5e2e1;">${location || '—'}</td></tr>
            </table>
          </div>
          <p style="color: #c4c7c7; font-size: 14px;">
            A member of our team will reach out to confirm availability and discuss your vision in detail.
          </p>
          <p style="color: #8e9192; font-size: 12px; margin-top: 32px;">— The Rohit Studio Team</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, id: booking._id }, { status: 201 });
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { checkAuth } = await import('@/lib/auth-check');
    const isAuthed = await checkAuth();
    if (!isAuthed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const bookings = await Booking.find().sort({ createdAt: -1 });
    return NextResponse.json({ bookings });
  } catch (error) {
    console.error('Booking GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
