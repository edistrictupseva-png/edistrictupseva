const SITE = 'https://edistrictupseva.com';
const slugs = [
  '', 'income-certificate', 'caste-certificate', 'domicile-certificate',
  'birth-certificate', 'death-certificate', 'parivar-register-nakal',
  'self-declaration-form', 'csc-guide', 'about-us', 'contact-us',
  'login-registration', 'status-verification', 'ews-certificate',
  'privacy-policy', 'disclaimer', 'editorial-policy', 'document-checklist',
  'blog', 'blog/kasganj-certificate-clearance-october-2026',
  'blog/certificate-print-download-verification',
  'blog/esathi-login-forgot-password-otp',
  'blog/esathi-download',
  'blog/edistrict-forms-download',
  'blog/edistrict-helpline-contact',
  'blog/up-scholarship-verification-november-2026',
  'blog/janhit-guarantee-appeal-delayed-certificate',
  'blog/rani-laxmibai-scooty-yojana-verification-november-2026',
  'blog/up-scholarship-deadline-extension-13-november-2026',
  'blog/up-scholarship-verification-payment-date',
  'blog/digital-life-certificate-jeevan-pramaan',
  'blog/domicile-certificate-download-verification',
  'blog/birth-certificate-download-correction',
];
export function GET() {
  // Per-slug lastmod: 2026-10-27 = pages content-edited in this fix round;
  // 2026-10-22 = trust pages not edited in this round.
  const lastmodBySlug = {
    '': '2026-11-29',
    'income-certificate': '2026-11-29',
    'caste-certificate': '2026-11-29',
    'domicile-certificate': '2026-11-30',
    'birth-certificate': '2026-11-29',
    'death-certificate': '2026-11-29',
    'parivar-register-nakal': '2026-11-29',
    'self-declaration-form': '2026-11-29',
    'csc-guide': '2026-11-29',
    'login-registration': '2026-11-28',
    'status-verification': '2026-11-29',
    'ews-certificate': '2026-11-28',
    'about-us': '2026-11-27',
    'contact-us': '2026-10-22',
    'privacy-policy': '2026-12-01',
    'disclaimer': '2026-10-22',
    'editorial-policy': '2026-11-27',
    'document-checklist': '2026-11-28',
    'blog': '2026-12-02',
    'blog/certificate-print-download-verification': '2026-11-30',
    'blog/esathi-login-forgot-password-otp': '2026-11-28',
    'blog/esathi-download': '2026-11-28',
    'blog/edistrict-forms-download': '2026-11-28',
    'blog/edistrict-helpline-contact': '2026-11-28',
    'blog/kasganj-certificate-clearance-october-2026': '2026-11-29',
    'blog/up-scholarship-verification-november-2026': '2026-11-28',
    'blog/janhit-guarantee-appeal-delayed-certificate': '2026-11-28',
    'blog/rani-laxmibai-scooty-yojana-verification-november-2026': '2026-11-28',
    'blog/up-scholarship-deadline-extension-13-november-2026': '2026-11-28',
    'blog/up-scholarship-verification-payment-date': '2026-11-28',
    'blog/digital-life-certificate-jeevan-pramaan': '2026-11-28',
    'blog/domicile-certificate-download-verification': '2026-11-30',
    'blog/birth-certificate-download-correction': '2026-12-02',
  };
  const entries = slugs.flatMap((s) => {
    const lastmod = lastmodBySlug[s];
    const hi = `${SITE}/${s ? s + '/' : ''}`;
    const en = `${SITE}/en/${s ? s + '/' : ''}`;
    const alternates = `
      <xhtml:link rel="alternate" hreflang="hi-IN" href="${hi}" />
      <xhtml:link rel="alternate" hreflang="en-IN" href="${en}" />
      <xhtml:link rel="alternate" hreflang="x-default" href="${hi}" />`;
    return [
      `  <url><loc>${hi}</loc><lastmod>${lastmod}</lastmod>${alternates}\n  </url>`,
      `  <url><loc>${en}</loc><lastmod>${lastmod}</lastmod>${alternates}\n  </url>`,
    ];
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
