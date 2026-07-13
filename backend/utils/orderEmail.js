const nodemailer = require('nodemailer');

const sendOrderEmail = async (userEmail, userName, orderId, total) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: `"DelishGO 🍔" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: `Order Confirmed! ID: #${orderId.slice(-6).toUpperCase()}`,
    html: `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; border: 1px solid #f0f0f0; border-radius: 15px; overflow: hidden; color: #333;">
        <div style="background-color: #ea580c; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0; font-style: italic;">DelishGO</h1>
        </div>
        
        <div style="padding: 30px;">
          <h2 style="color: #ea580c; margin-top: 0;">Hello ${userName}!</h2>
          <p style="font-size: 16px; line-height: 1.6;">
            Your order has been placed successfully! Our kitchen team is already busy preparing your delicious meal. 👨‍🍳
          </p>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #e2e8f0;">
            <p style="margin: 5px 0;"><strong>Order ID:</strong> <span style="font-family: monospace; color: #ea580c;">${orderId}</span></p>
            <p style="margin: 5px 0;"><strong>Total Amount:</strong> <span style="font-size: 18px; font-weight: bold;">₹${total}</span></p>
          </div>
          
          <p style="font-size: 14px; color: #64748b;">
            You can track your order live in the <strong>Track Order</strong> section of our app using the Order ID provided above.
          </p>
          
          <div style="text-align: center; margin-top: 30px;">
            <p style="font-weight: bold; color: #ea580c; margin-bottom: 5px;">Thank you for choosing DelishGO!</p>
            <p style="font-size: 12px; color: #94a3b8;">Eat well, live well.</p>
          </div>
        </div>
        
        <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 11px; color: #94a3b8;">
          © 2024 DelishGO Food Delivery. All rights reserved.
        </div>
      </div>
    `
  };

  return transporter.sendMail(mailOptions);
};

module.exports = sendOrderEmail;