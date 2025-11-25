const ownerModel = require("../models/owner-model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateToken");

module.exports.ownerLogin = async (req, res) => {
    let { email, password } = req.body;

    let owner = await ownerModel.findOne({ email: email });
    if (!owner) {
        req.flash("error", "Invalid email or password");
        return res.redirect("/owners/login");
    }

    if (owner.password !== password) { // you can add bcrypt if needed
        req.flash("error", "Invalid email or password");
        return res.redirect("/owners/login");
    }

    req.flash("success", "Login successful!");
    res.redirect("/owners/admin");
};
