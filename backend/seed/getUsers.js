require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");


const getUser = async () => {
    await connectDB();

    const user = await User.findOne({
        email: "iqra@gmail.com"
    });

    console.log(user);
}

getUser();