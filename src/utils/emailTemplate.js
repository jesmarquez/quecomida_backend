const BRAND = {
  name: 'Sazona',
  color: '#B4530A',          // replace with your brand color
  textColor: '#2B2B2B',
  background: '#F6F3EE',
  // Brand font first, safe fallbacks after it
  font: "'Poppins', Arial, Helvetica, sans-serif",
  fontLink: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap',
};

function renderEmail({ preheader = '', heading, paragraphs = [], button, footer = '' }) {
  const body = paragraphs
    .map((p) => `<p style="margin:0 0 16px;font-size:16px;line-height:24px;color:${BRAND.textColor};">${p}</p>`)
    .join('');

  const buttonHtml = button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
         <tr><td style="background:${BRAND.color};border-radius:8px;">
           <a href="${button.url}" style="display:inline-block;padding:14px 28px;font-family:${BRAND.font};font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;">${button.label}</a>
         </td></tr>
       </table>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link href="${BRAND.fontLink}" rel="stylesheet">
  <title>${heading}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.background};font-family:${BRAND.font};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.background};">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;">
        <tr><td style="padding:32px 32px 8px;">
          <img src="${process.env.EMAIL_LOGO_URL}" alt="${BRAND.name}" width="160" style="display:block;border:0;height:auto;">
        </td></tr>
        <tr><td style="padding:16px 32px 32px;font-family:${BRAND.font};">
          <h1 style="margin:0 0 16px;font-size:24px;line-height:32px;color:${BRAND.textColor};">${heading}</h1>
          ${body}
          ${buttonHtml}
          ${footer ? `<p style="margin:24px 0 0;font-size:13px;line-height:20px;color:#777777;">${footer}</p>` : ''}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

module.exports = { renderEmail };