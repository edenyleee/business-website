import graphClient, { ContactForm } from "./graphClient";
import dotenv from 'dotenv';

dotenv.config();

const RECIPIENT = process.env.RECIPIENT_EMAIL;
const SENDER = process.env.SENDER_EMAIL;

export const sendMail = async (formData: ContactForm) => {
  await graphClient.api(`/users/${SENDER}/sendMail`).post({
    message: {
      subject: `New Contact Form Submission from ${formData.fullName}`,
      body: {
        contentType: "HTML",
        content: `
          <p><strong>Full Name:</strong> ${formData.fullName}</p>
          <p><strong>Company:</strong> ${formData.company || "N/A"}</p>
          <p><strong>Email:</strong> ${formData.email}</p>
          <p><strong>Phone:</strong> ${formData.phone || "N/A"}</p>
          <p><strong>Message:</strong><br/>${formData.message}</p>
        `,
      },
      toRecipients: [
        {
          emailAddress: {
            address: RECIPIENT,
          },
        },
      ],
    },
  });

  console.log("Email sent.");
};
