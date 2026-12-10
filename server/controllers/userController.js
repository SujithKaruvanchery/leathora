const register = async (req, res) => {
    try {
        res.status(201).json({
            message: "Register API working"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const login = async (req, res) => {
    try {
        res.status(200).json({
            message: "Login API working"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    register,
    login
};