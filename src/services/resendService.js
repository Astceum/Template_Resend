import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Función para enviar correos usando Resend
export const sendResendEmail = async (userName, userEmail, userPhone) => {
  return await resend.emails.send({
    from: "Página <noreply@tu-dominio.com>", // Correo de envío (verificado en Resend)
    to: "example@dominio-reseptor.com", // Correo receptor
    subject: "Solicitud de Contacto",
    html: `
      <h1>Nueva solicitud</h1>
      <h3>Datos de contacto:</h3>
      <p><strong>- Nombre:</strong> ${userName}</p>
      <p><strong>- Teléfono:</strong> ${userPhone || "No proporcionado"}</p>
      <p><strong>- Email:</strong> ${userEmail}</p>
    `,
  });
};
