const express = require("express");
const { register, login, logout, getUsers, getUser, updateUser, deleteUser } = require("../controllers/userController");
const authUser = require("../middlewares/authUser");
const router = express.Router();

router.post('/register', register);
router.put('/login', login);
router.post('/logout', logout);
router.get('/', getUsers);
router.get('/profile', authUser, getUser);
router.put('/:id', authUser, updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
