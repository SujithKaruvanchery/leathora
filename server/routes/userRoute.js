const express = require("express");
const { register, login, logout, getUsers, getUser, updateUser } = require("../controllers/userController");
const router = express.Router();

router.post('/register',register);
router.put('/login',login);
router.post('/logout',logout);
router.get('/',getUsers);
router.get('/:id',getUser);
router.put('/:id', updateUser);

module.exports = router;
