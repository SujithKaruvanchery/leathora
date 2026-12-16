const User = require("../models/userModel");
const bcrypt = require('bcrypt');
const { generateToken } = require("../utils/token");

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        const token = generateToken(newUser);

        return res.status(201).json({
            message: "Registration successful",
            token,
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password, existingUser.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const token = generateToken(existingUser);

        return res.status(200).json({
            message: "Login successful",
            token,
            data: {
                id: existingUser._id,
                name: existingUser.name,
                email: existingUser.email
            }
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const logout = async (req, res) => {
    try {

        if (!token) {
            return res.status(401).json({
                message: "User is not logged in"
            });
        }

        res.clearCookie("token");

        return res.status(200).json({
            message: "Logout successful",
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            message: "Users fetched successfully",
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            message: "User fetched successfully",
            data: user
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const { name, email } = req.body;

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (name !== undefined) user.name = name;
        if (email !== undefined) user.email = email;

        const updateUser = await user.save();

        return res.status(200).json({
            message: "User updated successfully",
            data: updateUser
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully",
            data: user
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    register,
    login,
    logout,
    getUsers,
    getUser,
    updateUser,
    deleteUser
};