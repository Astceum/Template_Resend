import { sendResendEmail } from "../services/resendService.js";

// Controlador para enviar correos
export const sendEmail = async (req, res) => {
  const { userName, userEmail, userPhone } = req.body;

  try {
    const response = await sendResendEmail(userName, userEmail, userPhone);
    res.status(200).json({ success: true, data: response });
  } catch (error) {
    console.error("Error al enviar correo:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};
