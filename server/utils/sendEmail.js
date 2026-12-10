import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();


export const sendPasswordResetEmail = async (toEmail, toName, resetLink) => {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_RESET_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.error('EmailJS credentials missing in server .env');
    return false;
  }

  try {
    await axios.post('https://api.emailjs.com/api/v1.0/email/send', {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        to_name: toName,
        to_email: toEmail,
        reset_link: resetLink,
      },
    });
    return true;
  } catch (error) {
    console.error('EmailJS Error:', error.response?.data || error.message);
    return false;
  }
};