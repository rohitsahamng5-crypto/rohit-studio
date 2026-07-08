import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Contact from '@/models/Contact';
import resend from '@/lib/resend';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    // Save to MongoDB
    await connectDB();
    const contact = await Contact.create({ name, email, subject, message });

    // Send notification email to studio
    const studioEmail = process.env.STUDIO_EMAIL || 'hello@rohitstudio.com';

    await resend.emails.send({
      from: 'Rohit Studio <onboarding@resend.dev>',
      to: studioEmail,
      subject: `New Contact: ${subject || 'No Subject'} — from ${name}`,
      html: `
        <div style="font-family: Inter, sans-serif; background: #131313; color: #e5e2e1; padding: 40px; border-radius: 8px; max-width: 600px;">
          <h1 style="color: #e9c349; font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 8px;">New Contact Message</h1>
          <p style="color: #c4c7c7; margin-bottom: 32px; font-size: 13px;">Received via Rohit Studio website</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; width: 120px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Name</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;">${name}</td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;"><a href="mailto:${email}" style="color: #e9c349;">${email}</a></td></tr>
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #353535; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Subject</td><td style="padding: 12px 0; border-bottom: 1px solid #353535;">${subject || '—'}</td></tr>
            <tr><td style="padding: 12px 16px 12px 0; color: #c4c7c7; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; vertical-align: top;">Message</td><td style="padding: 12px 0; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</td></tr>
          </table>
          <p style="margin-top: 32px; font-size: 12px; color: #8e9192;">Contact ID: ${contact._id} · ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
        </div>
      `,
    });

    // Send auto-reply to client
    await resend.emails.send({
      from: 'Rohit Studio <onboarding@resend.dev>',
      to: email,
      subject: 'We received your message — Rohit Studio',
      html: `
        <div style="font-family: Inter, sans-serif; background: #131313; color: #e5e2e1; padding: 40px; border-radius: 8px; max-width: 600px;">
          <h1 style="color: #e9c349; font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 8px;">Thank you, ${name}.</h1>
          <p style="color: #c4c7c7; line-height: 1.6; margin-bottom: 24px;">We have received your message and will get back to you within 24 hours.</p>
          <div style="padding: 24px; background: rgba(233,195,73,0.05); border-left: 2px solid #e9c349; margin-bottom: 32px;">
            <p style="color: #c4c7c7; line-height: 1.6; margin: 0; font-style: italic;">"${message.substring(0, 200)}${message.length > 200 ? '...' : ''}"</p>
          </div>
          <p style="color: #c4c7c7; font-size: 14px;">— The Rohit Studio Team</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true, id: contact._id }, { status: 201 });
  } catch (error) {
    console.error('Contact API error:', error);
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
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return NextResponse.json({ contacts });
  } catch (error) {
    console.error('Contact GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
