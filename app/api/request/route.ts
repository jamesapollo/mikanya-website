import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Sender must be on a domain verified in Resend.
const FROM = 'Mikanya Logistics <requests@mikanyalogistics.com>';
// Internal inbox that receives new requests.
const TO = 'mika@mikanyalogistics.com';

type RequestPayload = {
  service?: string;
  location?: string;
  description?: string;
  photos?: { name: string; size: number }[];
  date?: string;
  time?: string;
  budget?: string;
  urgency?: string;
  payment?: string;
  name?: string;
  email?: string;
  phone?: string;
};

const esc = (v: unknown) =>
  String(v ?? '—')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function row(label: string, value: unknown) {
  return `<tr>
    <td style="padding:8px 0;color:#71717a;font-size:13px;width:140px;vertical-align:top;">${esc(label)}</td>
    <td style="padding:8px 0;color:#18181b;font-size:13px;font-weight:500;">${esc(value)}</td>
  </tr>`;
}

function internalEmail(d: RequestPayload, ref: string) {
  const photos = d.photos?.length ? `${d.photos.length} attached (${d.photos.map((p) => esc(p.name)).join(', ')})` : 'None';
  return `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:560px;margin:0 auto;">
    <h2 style="font-size:18px;color:#18181b;">New service request · ${esc(ref)}</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${row('Service', d.service)}
      ${row('Location', d.location)}
      ${row('Date / time', `${d.date ?? '—'} · ${d.time ?? '—'}`)}
      ${row('Urgency', d.urgency)}
      ${row('Budget', d.budget ? `KES ${esc(d.budget)}` : '—')}
      ${row('Payment', d.payment)}
      ${row('Name', d.name)}
      ${row('Phone', d.phone)}
      ${row('Email', d.email)}
      ${row('Photos', photos)}
    </table>
    <div style="margin-top:16px;padding-top:16px;border-top:1px solid #e4e4e7;">
      <div style="color:#71717a;font-size:13px;margin-bottom:6px;">Description</div>
      <div style="color:#27272a;font-size:14px;line-height:1.55;">${esc(d.description)}</div>
    </div>
  </div>`;
}

function customerEmail(d: RequestPayload, ref: string) {
  return `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:560px;margin:0 auto;">
    <h2 style="font-size:18px;color:#18181b;">We've received your request</h2>
    <p style="color:#27272a;font-size:14px;line-height:1.6;">
      Hi ${esc(d.name)}, thanks for reaching out to Mikanya Logistics. Your request reference is
      <strong>${esc(ref)}</strong>. An associate will review it and match you with a vetted provider shortly.
    </p>
    <table style="width:100%;border-collapse:collapse;margin-top:8px;">
      ${row('Service', d.service)}
      ${row('Location', d.location)}
      ${row('Date / time', `${d.date ?? '—'} · ${d.time ?? '—'}`)}
    </table>
    <p style="color:#71717a;font-size:13px;line-height:1.6;margin-top:16px;">
      Need to reach us sooner? WhatsApp an associate on +254 714 579 360.
    </p>
  </div>`;
}

export async function POST(request: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 500 });
  }

  let data: RequestPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  if (!data.service || !data.name || !data.phone) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }

  const ref = `MK-${Math.floor(Math.random() * 9000) + 1000}`;

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: data.email || undefined,
      subject: `New request · ${data.service} · ${ref}`,
      html: internalEmail(data, ref),
    });
    if (error) {
      console.error('Resend internal email error:', error);
      return NextResponse.json({ error: 'Could not send request.' }, { status: 502 });
    }

    // Confirmation to the customer (best-effort — failure here doesn't fail the request).
    if (data.email) {
      const { error: confirmError } = await resend.emails.send({
        from: FROM,
        to: data.email,
        subject: `Request received · ${ref}`,
        html: customerEmail(data, ref),
      });
      if (confirmError) console.error('Resend confirmation email error:', confirmError);
    }

    return NextResponse.json({ ok: true, ref });
  } catch (err) {
    console.error('Request submission failed:', err);
    return NextResponse.json({ error: 'Could not send request.' }, { status: 500 });
  }
}
