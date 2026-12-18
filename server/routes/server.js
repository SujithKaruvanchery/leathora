const express = require("express");
const router = express.Router();

const userRoute = require("./userRoute");
const productRoute = require("./productRoute")
const adminRoute = require("./adminRoute")

router.use("/user", userRoute);
router.use("/product", productRoute)
router.use("/admin", adminRoute)

module.exports = router;