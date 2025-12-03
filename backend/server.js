require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: ["http://localhost:3000", "https://YOUR_WEBSITE_DOMAIN.com"],
  methods: ["POST"],
}));
app.use(express.json());

// ✅ Gmail SMTP Transport (SECURE)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// ✅ Verify SMTP
transporter.verify((err) => {
  if (err) console.error("❌ SMTP Error:", err);
  else console.log("✅ Gmail SMTP Connected");
});

// ✅ CONTACT API
app.post("/send", async (req, res) => {
  const { name, email, projectType, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }

  try {
    // ✅ Email to Admin (YOU)
    const adminMail = {
      from: `"RABNEX Website" <${process.env.MAIL_USER}>`,
      to: process.env.MAIL_USER,
      replyTo: email,
      subject: `🚀 New Lead from ${name} - ${projectType}`,
      html: `
        <h2>New Website Lead</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Service:</strong> ${projectType}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    // ✅ Auto-reply to User
    const userReply = {
      from: `"RABNEX Innovations" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "✅ We received your message – RABNEX Innovations",
      html: `
        <p>Hi ${name},</p>
        <p>Thank you for contacting <strong>RABNEX Innovations</strong>.</p>
        <p>We have received your message regarding <b>${projectType}</b>.</p>
        <blockquote>${message}</blockquote>
        <p>Our team will contact you within <b>24–48 hours</b>.</p>
        <br/>
        <p>Best Regards,</p>
        <p><strong>RABNEX Innovations Team</strong></p>
      `,
    };

    await transporter.sendMail(adminMail);
    await transporter.sendMail(userReply);

    res.status(200).json({ success: true, message: "Message sent successfully" });

  } catch (error) {
    console.error("❌ Mail error:", error);
    res.status(500).json({ success: false, message: "Email failed" });
  }
});

// ✅ Server Start
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
app.use((req, res, next) => {
  if (req.method === "POST" && req.headers.origin !== "https://YOUR_WEBSITE_DOMAIN.com") {
    return res.status(403).json({ success: false });
  }
  next();
});
