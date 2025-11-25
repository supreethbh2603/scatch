// const express = require("express");
// const router = express.Router();
// const ownerModel = require("../models/owner-model");

// if (process.env.NODE_ENV === "development") {
//   router.get("/create", async (req, res) => {
//     let owners = await ownerModel.find();
//     if (owners.length > 0) {
//       return res
//         .status(503)
//         .send("You don't have permission to create a new owner");
//     }
//     let {fullname,email,password}= req.body;
//     let createdOwner= await ownerModel.create({
//       fullname,
//       email,
//       password,
//     });
//     res.status(201).send(createdOwner);
//   });
// }

// router.get("/", (req, res) => {
//   res.send("hii this router is working");
// });

// router.get("/admin", (req, res) => {
//   let success = req.flash("success");
//   res.render("createproducts",{success});
// });

// module.exports = router;


const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");
const { ownerLogin } = require("../controllers/ownerAuthController");

// SHOW CREATE-OWNER FORM
router.get("/create", (req, res) => {
    let error = req.flash("error");
    let success = req.flash("success");
    res.render("create-owner", { error, success });
});

// CREATE OWNER (ONLY IF NONE EXISTS)
router.post("/create", async (req, res) => {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
        req.flash("error", "You don't have permission to create another owner");
        return res.redirect("/owners/create");
    }

    let { fullname, email, password } = req.body;
    let createdOwner = await ownerModel.create({
        fullname,
        email,
        password,
    });

    req.flash("success", "Owner created successfully");
    res.redirect("/owners/login");
});

// SHOW OWNER LOGIN PAGE
router.get("/login", (req, res) => {
    let error = req.flash("error");
    res.render("owner-login", { error });
});

// OWNER LOGIN PROCESS
router.post("/login", ownerLogin);

// ADMIN DASHBOARD (AFTER LOGIN)
router.get("/admin", (req, res) => {
    let success = req.flash("success");
    res.render("createproducts", { success });
});

module.exports = router;
