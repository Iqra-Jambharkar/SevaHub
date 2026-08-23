const express = require("express");
const router = express.Router();

const { signupUser, loginUser } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signupUser);
router.post("/login", loginUser);
router.get("/protected", authMiddleware, (req, res) => {
    return res.status(200).json({
        message: "You have access to this protected route",
        userId: req.user
    });
});

module.exports = router;