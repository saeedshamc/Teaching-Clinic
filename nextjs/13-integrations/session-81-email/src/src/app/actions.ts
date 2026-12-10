"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(to: string, name: string) {
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to,
      subject: "Welcome!",
      html: `<h1>Welcome, ${name}!</h1><p>Thanks for signing up.</p>`,
    });
    return { success: true };
  } catch (error) {
    return { error: "Failed to send email" };
  }
}
