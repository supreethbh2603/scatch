const express = require("express");
const router = express.Router();
const isloggedin = require("../middlewares/isLoggedin");
const productModel = require("../models/product-model");
const isLoggedin = require("../middlewares/isLoggedin");
const userModel = require("../models/user-model");

const { sendOrderEmail } = require("../utils/sendEmail");
const { sendOrderSMS } = require("../utils/sendSMS");


router.get("/", function (req, res) {
  let registered= req.flash('registered') // this need to be tried and verified
  let error = req.flash("error");
  // registered here is a flash message for successful registration of the user 
  res.render("index", { error ,registered, loggedin:false, showAdminLogin: true});
});

router.get("/shop", isLoggedin,async function (req, res) {
  let products= await productModel.find();
  let success_cart = req.flash('success_cart');
  res.render("shop",{ products, success_cart});
});

router.get("/cart", isLoggedin, async (req, res) => {
  let user = await userModel
  .findOne({ email: req.user.email })
  .populate("cart.product");
  
  
  // console.log(user.cart);   cart: user.cart
  // console.log(user.cart);
  res.render("cart", { user });
});


router.get("/addtocart/:productid", isLoggedin, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email });

  // let index = user.cart.findIndex(item => item.product == req.params.productid);
  let index = user.cart.findIndex(
    item => item.product?.toString() === req.params.productid
);



  if(index !== -1){
      user.cart[index].quantity += 1;
  } 
  else {
      user.cart.push({ product: req.params.productid, quantity: 1 });
  }

  await user.save();
  req.flash("success_cart", "Added to cart");
  res.redirect("/shop");
});

// router.get("/addtocart/:productid", isLoggedin, async function (req, res) {
//   let user = await userModel.findOne({ email: req.user.email });
//   user.cart.push(req.params.productid);
//   await user.save();
//   // flash messages not working
//   req.flash("success_cart","Added to cart");
//   res.redirect("/shop");
// });


router.get("/cart/increase/:productid", isLoggedin, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email });

  // let item = user.cart.find(item => item.product == req.params.productid);
  let item = user.cart.find(item => item.product.toString() === req.params.productid);

  item.quantity++;

  await user.save();
  res.redirect("/cart");
});

router.get("/cart/decrease/:productid", isLoggedin, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email });

  // let item = user.cart.find(item => item.product == req.params.productid);
  let item = user.cart.find(item => item.product.toString() === req.params.productid);

  
  if(item.quantity > 1){
      item.quantity--;
  } else {
      // remove if reaches 0
      user.cart = user.cart.filter(i => i.product != req.params.productid);
  }

  await user.save();
  res.redirect("/cart");
});



router.get("/account", isLoggedin, async (req, res) => {
  let user = await userModel
    .findOne({ email: req.user.email })
    .populate("orders.items.product");   // in case orders store product refs
  res.render("account", { user });
});


router.get("/checkout", isLoggedin, async (req, res) => {
    let user = await userModel
        .findOne({ email: req.user.email })
        .populate("cart.product");

    res.render("checkout", { user });
});


router.post("/place-order", isLoggedin, async (req, res) => {
    let user = await userModel
        .findOne({ email: req.user.email })
        .populate("cart.product");

    let { fullname, phone, address, city, pincode, payment } = req.body;

    if (!user.contact) {
        user.contact = phone;
    }

    // CREATE ORDER OBJECT
    let order = {
        orderId: "ORD" + Date.now(),
        items: user.cart,
        totalAmount: user.cart.reduce((sum, item) => 
            sum + item.product.price * item.quantity, 0),
        fullname,
        phone,
        address,
        city,
        pincode,
        payment,
        date: new Date()
    };

    // PUSH INTO USER ORDER HISTORY
    user.orders.push(order);

    // EMPTY THE CART
    user.cart = [];
    await user.save();

    // SEND EMAIL + SMS
    await sendOrderEmail(user.email, order, user);
    await sendOrderSMS(phone, order);

    // SHOW SUCCESS PAGE
    res.render("order-success", { order });
});



module.exports = router;