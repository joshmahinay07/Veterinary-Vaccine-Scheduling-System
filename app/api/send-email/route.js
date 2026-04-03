import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

/** 📧 NOTIFICATION ENGINE: High-Fidelity Clinical Relay **/
export async function POST(req) {
  try {
    const { email, customerName, petName, date, time, doctor } = await req.json();

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    // 🔬 SIMULATION MODE: Verification fail-safe for local development
    if (!user || user.includes('your-email') || !pass) {
      console.log("\n--- 📧 GMAIL NOTIFICATION SIMULATED SUCCESS ---");
      console.log(`RECIPIENT: ${email}`);
      console.log(`MESSAGE: Hi ${customerName}, ${petName}'s visit with ${doctor} is scheduled for ${date} at ${time}.`);
      console.log("-----------------------------------------------\n");
      
      return NextResponse.json({ 
        success: true, 
        simulated: true, 
        message: "Clinical notification simulated successfully in Terminal. Configure .env.local for live delivery." 
      });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass }
    });

    const mailOptions = {
      from: `"Veterinary System" <${user}>`,
      to: email,
      subject: `Booking Confirmed: ${petName}'s Clinical Visit 🐾`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #10b981;">Appointment Scheduled! ✅</h2>
          <p>Hi <strong>${customerName}</strong>,</p>
          <p>This is to confirm your clinical visit for <strong>${petName}</strong>.</p>
          <hr style="border: 1px solid #eee;" />
          <p><strong>Professional:</strong> ${doctor}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <hr style="border: 1px solid #eee;" />
          <p style="font-size: 0.9em; color: #666;">Thank you for choosing our veterinary clinic.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email Engine Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
