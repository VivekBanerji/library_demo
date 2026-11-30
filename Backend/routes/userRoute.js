const express = require("express");
const { userCreate, userLogin, userProfile, getAllStudents } = require("../controllers/userController");
const { authUser, adminOnly } = require("../middlewares/authUser");
const router = express.Router();

router.post("/create", userCreate);
router.post("/login", userLogin);
router.get("/profile", authUser, userProfile);
router.get("/students", authUser, adminOnly, getAllStudents);


module.exports = { userRouter: router };