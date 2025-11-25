const mongoose = require('mongoose');


const userSchema = mongoose.Schema({
    fullname:String,
    email:String,
    password:String,
    cart: [{
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products"
    },
    quantity: {
        type: Number,
        default: 1
    }
}],

    isAdmin: Boolean,
    orders: [
    {
        orderId: String,
        items: [
            {
                product: { type: mongoose.Schema.Types.ObjectId, ref: "products" },
                quantity: Number
            }
        ],
        totalAmount: Number,
        fullname: String,
        phone: String,
        address: String,
        city: String,
        pincode: String,
        payment: String,
        date: Date
    }
],

    contact:Number,
    picture: String

});

module.exports = mongoose.model('user',userSchema)