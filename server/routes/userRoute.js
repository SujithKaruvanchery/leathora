const express = require("express");
const { register, login, logout, getUsers } = require("../controllers/userController");
const router = express.Router();

router.post('/register',register);
router.put('/login',login);
router.post('/logout',logout);
router.get('/',getUsers);

module.exports = router;
