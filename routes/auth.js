const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const checkRole = require("../middlewares/checkRole");
const { signup, login, getProfile, getAllUsers } = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", verifyToken, getProfile);
router.get("/users", verifyToken, checkRole("admin"), getAllUsers);

module.exports = router;
