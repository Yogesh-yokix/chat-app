import nodemailer from 'nodemailer';
import { createWelcomeEmailTemplate } from './emailTemplates.js';
import {ENV} from '../lib/env.js'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: ENV.GMAIL_USER,       // Your full Gmail address
    pass: ENV.GMAIL_APP_PASS,   // The 16-character App Password (no spaces)
  },
});

export async function sendWelcomeEmail(email,name,clientURL) {
  try {
    const mailOptions = {
      from: ENV.GMAIL_USER, 
      to: email,
      subject: 'Welcome to our platform!',
      html: createWelcomeEmailTemplate(name,clientURL),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw new Error('Failed to send welcome email');
  }
}
