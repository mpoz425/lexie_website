import { practice } from '../practice.ts';
import type { Inquiry } from './inquiry.ts';

const subjects = {
  general: 'General Inquiry',
  therapy: 'Individual Therapy Inquiry',
  supervision: 'Clinical Supervision Inquiry',
};

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

type Row = [label: string, value: string, href?: string];

// Use inline styles and tables so the layout survives email clients that strip stylesheets.
function details(title: string, rows: Row[]) {
  const cells = rows.map(([label, value, href]) => {
    const text = escapeHtml(value);
    const content = href
      ? `<a href="${escapeHtml(href)}" style="color:#285c89;text-decoration:underline">${text}</a>`
      : text;
    return `<tr>
      <th scope="row" width="42%" align="left" valign="top" style="padding:12px 8px 12px 0;color:#45617c;font:normal 14px/21px Arial,sans-serif;border-bottom:1px solid #dbe6ee">${label}</th>
      <td valign="top" style="padding:12px 0;font:bold 15px/21px Arial,sans-serif;color:#183754;border-bottom:1px solid #dbe6ee;overflow-wrap:anywhere;word-break:break-word">${content}</td>
    </tr>`;
  }).join('');
  return `<tr><td style="padding:24px 6% 0">
    <h2 style="margin:0 0 4px;font:normal 23px/29px Georgia,serif;color:#183754">${title}</h2>
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;border-collapse:collapse">${cells}</table>
  </td></tr>`;
}

export function inquiryEmail(data: Inquiry) {
  const subject = subjects[data.topic];
  const service: Row[] = [];
  if (data.topic === 'supervision') {
    service.push(['Current license', data.license], ['Supervision format', data.format]);
  } else if (data.topic === 'therapy') {
    service.push(['Session preference', data.session]);
  }
  if (data.topic !== 'general') service.push(['Preferred start', data.start]);

  const email = `mailto:${encodeURIComponent(data.email).replace('%40', '@')}`;
  const number = data.phone?.replace(/[^\d+]/g, '');
  const contact: Row[] = [['Preferred reply', data.reply], ['Email', data.email, email]];
  if (data.phone) contact.push(['Phone', data.phone, `tel:${number}`]);
  const [action, href] = {
    'Email': ['Reply by email', email],
    'Text message': ['Send a text', `sms:${number}`],
    'Phone call': ['Call back', `tel:${number}`],
  }[data.reply];

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#f2f6fa">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f2f6fa">
    <tr><td align="center" style="padding:24px 8px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff"
        style="max-width:600px;table-layout:fixed;text-align:left;border:1px solid #dbe6ee;border-radius:12px;overflow:hidden;color:#183754">
        <tr><td bgcolor="#183754" style="padding:20px 6%;border-top:5px solid #76a8d0;font:normal 21px/27px Georgia,serif;color:#ffffff">
          ${escapeHtml(practice.name)}
        </td></tr>
        <tr><td bgcolor="#eaf4fc" style="padding:24px 6%;overflow-wrap:anywhere">
          <h1 style="margin:0;font:normal 31px/37px Georgia,serif;color:#183754">${subject}</h1>
          <p style="margin:8px 0 0;font:16px/24px Arial,sans-serif;color:#354e65">From <strong>${escapeHtml(data.name)}</strong></p>
        </td></tr>
        ${data.message ? `<tr><td style="padding:24px 6% 0">
          <h2 style="margin:0 0 12px;font:normal 23px/29px Georgia,serif;color:#183754">Message</h2>
          <div style="padding:5px 0 5px 16px;border-left:3px solid #76a8d0;color:#243f58;font:16px/25px Arial,sans-serif;overflow-wrap:anywhere">${escapeHtml(data.message).replace(/\r?\n/g, '<br>')}</div>
        </td></tr>` : ''}
        ${service.length ? details(data.topic === 'supervision' ? 'Supervision details' : 'Therapy preferences', service) : ''}
        ${details('Contact details', contact)}
        <tr><td style="padding:24px 6% 30px">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
            <td bgcolor="#285c89" style="border-radius:7px;padding:14px 24px">
              <a href="${escapeHtml(href)}" style="font:bold 15px/20px Arial,sans-serif;color:#ffffff;text-decoration:none">${action}</a>
            </td>
          </tr></table>
        </td></tr>
        <tr><td bgcolor="#eff6fb" align="center" style="padding:16px 6%;color:#45617c;font:13px/20px Arial,sans-serif">
          ${escapeHtml(`${practice.street}, ${practice.city}, ${practice.state} ${practice.zip}`)}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  const text = [
    `${subject} from ${data.name}`, data.message,
    ...[service, contact].map(rows => rows.map(([label, value]) => `${label}: ${value}`).join('\n')),
  ].filter(Boolean).join('\n\n');

  return { subject, html, text, reply_to: data.email };
}
