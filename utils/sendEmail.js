const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendOrderEmail = async (to, order, user) => {
  const html = `
        <h2>Order Placed Successfully!</h2>
        <p><strong>Hi ${user.fullname},</strong></p>
        <p>Your order has been placed.</p>
        <p><strong>Order ID:</strong> ${order.orderId}</p>
        <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
        <p>Thank you for shopping with Scatch!</p>
    `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: to,
    subject: "Your Scatch Order Confirmation",
    html,
  });
//   console.log("EMAIL_USER:", process.env.EMAIL_USER);
//   console.log("EMAIL_PASS:", process.env.EMAIL_PASS);
};
