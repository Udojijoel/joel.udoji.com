import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // Replace with your verified domain later
      to: [process.env.CONTACT_EMAIL ?? "udojijoel52@gmail.com"],
      reply_to: email,
      subject: `New message from ${name} — Portfolio`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 560px; margin: 0 auto; color: #1c1917;">
          <div style="background: #f2ede6; border-radius: 12px; padding: 32px; margin-bottom: 24px;">
            <h2 style="margin: 0 0 4px; font-size: 1.25rem;">New portfolio message</h2>
            <p style="margin: 0; color: #78716c; font-size: 0.875rem;">Sent via joeldev.io contact form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #ddd8cf; color: #78716c; font-size: 0.8rem; width: 80px;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #ddd8cf; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #ddd8cf; color: #78716c; font-size: 0.8rem;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #ddd8cf;">
                <a href="mailto:${email}" style="color: #2563eb;">${email}</a>
              </td>
            </tr>
          </table>

          <div style="background: #faf8f5; border: 1px solid #ddd8cf; border-radius: 10px; padding: 20px;">
            <p style="margin: 0 0 8px; color: #78716c; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em;">Message</p>
            <p style="margin: 0; line-height: 1.75; white-space: pre-wrap;">${message}</p>
          </div>

          <p style="margin-top: 24px; color: #a8a29e; font-size: 0.75rem; text-align: center;">
            Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
