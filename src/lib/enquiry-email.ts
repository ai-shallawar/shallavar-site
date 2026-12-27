import type { Enquiry } from "./enquiries";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function enquiryHtml(enquiry: Enquiry, agreed: string) {
  // Visitors type these values, so they are escaped before they reach the email
  const { name, email, phone, company, service, budget, message, visits } = Object.fromEntries(
    Object.entries(enquiry).map(([k, v]) => [k, escapeHtml(v)]),
  ) as Enquiry;
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>New Contact Form Inquiry</title>
  <style>
    .message-text { white-space:pre-wrap; word-break:break-word; }
    @media (max-width:600px) {
      .container-width { width:100% !important; }
      .stack-column { display:block !important; max-width:100% !important; width:100% !important; }
      .padding-mobile { padding-left:20px !important; padding-right:20px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;width:100%;background-color:#f1f5f9;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9;">
    <tr>
      <td align="center" style="padding:30px 10px;">
        <table class="container-width" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
          <tr>
            <td align="center" style="background:linear-gradient(135deg, #16325b 0%, #16325b 100%);padding:36px 40px;">
              <table cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="center" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="font-size:36px;line-height:1;margin-right:12px;">📬</td>
                        <td style="font-size:26px;font-weight:700;color:#ffffff;padding-bottom:6px;">New Contact Form Inquiry</td>
                      </tr>
                    </table>
                    <table cellpadding="0" cellspacing="0" border="0" style="margin-top:10px;">
                      <tr>
                        <td style="font-size:14px;color:rgba(255,255,255,0.85);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">Shallavar Technologies website</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="height:4px;background:linear-gradient(to right, #16325b, #8fc9f7, #16325b);"></td></tr></table></td></tr>
          <tr>
            <td class="padding-mobile" style="padding:36px 40px 20px;">
              <table class="reset-table" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding-bottom:20px;">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="width:4px;height:24px;background-color:#16325b;border-radius:2px;"></td>
                        <td style="padding-left:12px;font-size:18px;font-weight:700;color:#1e293b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">Inquiry Details</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
                  <tr>
                    <td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background-color:#f8fafc;">
                      <table cellpadding="0" cellspacing="0" border="0" width="100%">
                        <tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">Name</td></tr>
                        <tr><td style="padding-top:6px;font-size:15px;color:#1e293b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;"><strong>${name}</strong></td></tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background-color:#ffffff;">
                      <table cellpadding="0" cellspacing="0" border="0" width="100%">
                        <tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">Email</td></tr>
                        <tr><td style="padding-top:6px;font-size:15px;">${email ? `<a href="mailto:${email}" style="color:#16325b;text-decoration:none;">${email}</a>` : "Not provided"}</td></tr>
                      </table>
                    </td>
                  </tr>
                  ${phone ? `<tr><td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background-color:#f8fafc;"><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;">Phone</td></tr><tr><td style="padding-top:6px;font-size:15px;"><a href="tel:${phone}" style="color:#16325b;text-decoration:none;">${phone}</a></td></tr></table></td></tr>` : ""}
                  ${company ? `<tr><td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background-color:#ffffff;"><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;">Company</td></tr><tr><td style="padding-top:6px;font-size:15px;color:#1e293b;">${company}</td></tr></table></td></tr>` : ""}
                  ${service ? `<tr><td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background-color:#f8fafc;"><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;">Service of Interest</td></tr><tr><td style="padding-top:6px;font-size:15px;color:#1e293b;">${service}</td></tr></table></td></tr>` : ""}
                  ${budget ? `<tr><td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;background-color:#ffffff;"><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;">Estimated Budget</td></tr><tr><td style="padding-top:6px;font-size:15px;color:#1e293b;">${budget}</td></tr></table></td></tr>` : ""}
                </table>
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
                  <tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;padding-bottom:10px;">Message</td></tr>
                  <tr><td style="background-color:#f0f7ff;border-left:4px solid #16325b;padding:20px;border-radius:0 8px 8px 0;"><p class="message-text" style="margin:0;font-size:14px;line-height:1.7;color:#1e293b;">${message || "No message"}</p></td></tr>
                  ${visits ? `<tr><td style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;padding:24px 0 10px;">Their visits to the website</td></tr><tr><td style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px 20px;"><p class="message-text" style="margin:0;font-size:14px;line-height:1.7;color:#1e293b;">${visits}</p></td></tr>` : ""}
                </table>
              </table>
            </td>
          </tr>
          <tr><td><table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="height:1px;background-color:#e2e8f0;"></td></tr></table></td></tr>
          <tr>
            <td align="center" style="background-color:#f8fafc;padding:24px 40px;border-radius:0 0 12px 12px;">
              <p style="font-size:12px;color:#94a3b8;margin:0;">This is an automated notification from the Shallavar contact form. Agreed to the Terms and Conditions and Privacy Policy, version ${agreed}.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const enquiryText = (e: Enquiry, agreed: string) => `New enquiry from shallavar.com

Name: ${e.name}
Phone: ${e.phone || "Not provided"}
Email: ${e.email || "Not provided"}
Business: ${e.company || "Not provided"}
Needs: ${e.service || "Not selected"}
Budget: ${e.budget || "Not selected"}

${e.message || "No message"}
${e.visits ? `\nTheir visits to the website\n${e.visits}\n` : ""}
Agreed to the Terms and Conditions and Privacy Policy, version ${agreed}`;
