import graphClient from "./graphClient";

export const sendMail = async () => {
  await graphClient.api('/users/edenlee@macon-tech.com/sendMail').post({
    message: {
      subject: '9/9/2018: concert',
      body: {
        contentType: 'HTML',
        content: 'The group represents Nevada.',
      },
      toRecipients: [
        {
          emailAddress: {
            address: 'AlexW@contoso.com',
          },
        },
      ],
      internetMessageHeaders: [
        {
          name: 'x-custom-header-group-name',
          value: 'Nevada',
        },
        {
          name: 'x-custom-header-group-id',
          value: 'NV001',
        },
      ],
    },
  });

  console.log("Email sent.");
  
};
