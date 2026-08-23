import nodemailer from 'nodemailer';

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = process.env.SMTP_PORT;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const CONTACT_EMAIL_TO = process.env.CONTACT_EMAIL_TO;

export const isMailerConfigured = () =>
  Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && CONTACT_EMAIL_TO);

let transporter = null;
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
};

export const sendContactEmail = async ({ name, email, message }) => {
  await getTransporter().sendMail({
    from: SMTP_USER,
    to: CONTACT_EMAIL_TO,
    replyTo: email,
    subject: `[MediMate お問い合わせ] ${name}様より`,
    text: `送信者: ${name} <${email}>\n\n${message}`,
  });
};
