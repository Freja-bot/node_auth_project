import nodemailer from 'nodemailer';

const tempAccount = await nodemailer.createTestAccount();
let mail;

const transporter = nodemailer.createTransport({
  host: 'smtp.ethereal.email',
  port: 587,
  secure: false,
  auth: {
    user: tempAccount.user,
    pass: tempAccount.pass,
  },
});

export async function sendMail(recipient, subject, message){
    mail = await transporter.sendMail({
        from: '"Home" <your.personal.email.viewer.page@example.com>',
        to: recipient,
        subject,
        text: message,
        html: `<b>${message}</b>`,
    });
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(mail));
}