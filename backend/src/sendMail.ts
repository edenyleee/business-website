import graphClient from "./graphClient";

export interface ContactForm {
  fullName: string;
  company?: string;
  email: string;
  phone?: string;
  message: string;
}

export const sendMail = async (formData: ContactForm) => {
  await graphClient.api('/users/contact@macon-tech.com/sendMail').post({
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
            address: "edenlee@macon-tech.com",
          },
        },
      ],
    },
  });

  console.log("Email sent.");
};
