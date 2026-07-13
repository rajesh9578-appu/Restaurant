const nodemailer = require('nodemailer');
require('dotenv').config();

/**
 * sendWelcomeEmail - User signup panna udanae welcome mail anupa
 * @param {string} userEmail - User oda email address
 * @param {string} userName - User oda name
 */
const sendWelcomeEmail = async (userEmail, userName) => {
  try {
    // 1. SMTP Transporter Setup (Gmail)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        // .env file-la irukka credentials-ah edukkom
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS  
      }
    });

    // 2. Email Template Design
    const mailOptions = {
      from: `"DelishGO 🍔" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: 'Welcome to DelishGO - Order Your Favorite Food! 🍕',
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; border: 1px solid #f0f0f0; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
          
          <div style="background-color: #ea580c; padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-style: italic; font-weight: 900; letter-spacing: -1px; font-size: 32px;">DelishGO</h1>
          </div>

          <div style="padding: 40px; background-color: white;">
            <h2 style="color: #333; margin-top: 0; font-size: 24px;">Welcome aboard, ${userName}!</h2>
            <p style="color: #666; font-size: 16px; line-height: 1.6;">
              We're so excited to have you here! At <b>DelishGO</b>, we're dedicated to bringing the best flavors from top-rated restaurants straight to your doorstep.
            </p>
            
            <div style="margin: 35px 0; text-align: center;">
              <a href="http://localhost:3000" style="background-color: #111; color: white; padding: 15px 35px; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 14px; display: inline-block; letter-spacing: 1px;">ORDER YOUR FIRST MEAL</a>
            </div>

            <p style="color: #666; font-size: 14px;">
              Whether it's a quick lunch or a family dinner, we've got you covered. Happy eating!
            </p>

            <p style="color: #999; font-size: 12px; border-top: 1px dashed #eee; padding-top: 20px; margin-top: 30px;">
              If you have any questions, simply reply to this email. Our support team is always here to help.
            </p>
          </div>

          <div style="background-color: #fafafa; padding: 20px; text-align: center; color: #bbb; font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px;">
            Team DelishGO © 2026
          </div>
        </div>
      `
    };

    // 3. Email-ah send pannunga
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent successfully to: ${userEmail} ✅`);
    return info;

  } catch (error) {
    // Error logic - Credentials thappa irundha inga log aagum
    console.error("Nodemailer Error ❌:", error.message);
    throw error;
  }
};

module.exports = sendWelcomeEmail;