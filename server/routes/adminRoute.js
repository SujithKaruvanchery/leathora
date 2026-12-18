const express = require("express");
const { getAllUsers, getSingleUser } = require("../controllers/adminController");

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/user/:id", getSingleUser);

module.exports = router;
