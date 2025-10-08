const express = require("express");
const userModel = require("../models/user-model");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const saltRounds = 10;

router.get("/", (req, res) => {
  res.send("hii this router is working");
});

router.post("/register", (req, res) => {
  try {
    let { email, fullname, password } = req.body;

    bcrypt.genSalt(saltRounds, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);
        else {
          let user = await userModel.create({
            email,
            password:hash,
            fullname,
          });
          res.send(user);
        }
      });
    });
  } catch (err) {
    res.send(err.message);
  }
});

module.exports = router;


// start from jwt token setup