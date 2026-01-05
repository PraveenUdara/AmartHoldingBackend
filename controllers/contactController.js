import sendEmail from "../utils/sendEmail.js";

export const sendContactMessage = async (req, res) => {
  const { name, phone, email, message } = req.body;

  if (!name || !phone || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    await sendEmail({ name, phone, email, message });
    return res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("Email error:", error);
    return res.status(500).json({ message: "Email failed to send" });
  }
};
