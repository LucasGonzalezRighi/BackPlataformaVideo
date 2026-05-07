import nodemailer from 'nodemailer';
import { env } from '../utils/env';
import { IMailConfig } from './mail.types';

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const sendEmail = async (config: IMailConfig) => {
  return await transporter.sendMail(config);
};
