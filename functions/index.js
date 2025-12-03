const functions = require("firebase-functions");
const nodemailer = require("nodemailer");
const cors = require("cors")({ origin: true });

const MAIL_USER = functions.config().mail.user;
const MAIL_PASS = functions.config().mail.pass;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: MAIL_USER,
    pass: MAIL_PASS,
  },
});

exports.send = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed");
    }

    const { name, email, projectType, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false });
    }

    try {
      // ✅ Email to YOU
      await transporter.sendMail({
        from: `"RABNEX Website" <${MAIL_USER}>`,
        to: MAIL_USER,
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

      // ✅ Auto-reply to user
      await transporter.sendMail({
        from: `"RABNEX Innovations" <${MAIL_USER}>`,
        to: email,
        subject: "✅ We received your message – RABNEX Innovations",
        html: `
          <p>Hi ${name},</p>
          <p>Thank you for contacting <b>RABNEX Innovations</b>.</p>
          <p>We received your message:</p>
          <blockquote>${message}</blockquote>
          <p>We will reply within 24–48 hours.</p>
          <br/>
          <p><b>RABNEX Team</b></p>
        `,
      });

      return res.json({ success: true });
    } catch (err) {
      console.error("Mail error:", err);
      return res.status(500).json({ success: false });
    }
  });
});
