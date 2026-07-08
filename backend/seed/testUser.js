require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");

const testUser = async () => {
    await connectDB();

    const user = new User({
        name: "Iqra",
        email: "iqra@gmail.com",
        password: "123456",
        role: "customer"
    });

    await user.save();
    console.log(user);
}

testUser();