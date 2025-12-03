import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, projectType, message } = body;

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ success: false, message: "All fields required" }),
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // ✅ Email to YOU (Admin)
    await transporter.sendMail({
      from: `"RABNEX Website" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_USER,
      replyTo: email,
      subject: `🚀 New Lead from ${name} - ${projectType}`,
      html: `
        <h2>New Website Lead</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Service:</b> ${projectType}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    });

    // ✅ Auto reply to user
    await transporter.sendMail({
      from: `"RABNEX Innovations" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "✅ We received your message – RABNEX Innovations",
      html: `
        <p>Hi ${name},</p>
        <p>Thank you for contacting <b>RABNEX Innovations</b>.</p>
        <p>We received your message regarding <b>${projectType}</b>.</p>
        <blockquote>${message}</blockquote>
        <p>Our team will reply within 24–48 hours.</p>
        <br/>
        <p><b>RABNEX Team</b></p>
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });

  } catch (err) {
    console.error("MAIL ERROR:", err);
    return new Response(JSON.stringify({ success: false }), { status: 500 });
  }
}
