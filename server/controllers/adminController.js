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

const getSingleUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findOne({
            _id: id,
            role: "user"
        }).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User fetched successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getAllUsers,
    getSingleUser
}