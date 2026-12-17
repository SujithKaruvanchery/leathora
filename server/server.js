const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv")
const connectDB = require("./config/db");
const routes = require("./routes/server.js");
const cookieParser = require("cookie-parser");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("MERN E-commerce Backend is Running!");
});

app.use("/api", routes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

startServer();