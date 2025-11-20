import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message)
    return res.status(400).json({ error: "All fields required." });

  try {
    await resend.emails.send({
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: process.env.EMAIL_TO,
      subject: `New Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`
    });

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("RESEND ERROR:", error);
    res.status(500).json({ error: "Failed to send message." });
  }
});

app.listen(process.env.PORT || 5000, () =>
  console.log("Backend running on port 5000")
);
