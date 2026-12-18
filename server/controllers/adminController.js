const User = require("../models/userModel");

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({
            role: "user"
        }).select("-password");

        return res.status(200).json({
            message: "Users fetched successfully",
            totalUsers: users.length,
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getAllUsers
}