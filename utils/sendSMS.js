const twilio = require("twilio");

const client = twilio(
    process.env.TWILIO_SID,
    process.env.TWILIO_AUTH
);

exports.sendOrderSMS = async (phone, order) => {
    return client.messages.create({
        from: process.env.TWILIO_PHONE,
        to: "+91" + phone,
        body: `Scatch Order Placed! OrderID: ${order.orderId}, Amount: ₹${order.totalAmount}`
    });
};
