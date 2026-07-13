const express = require("express");

const router = express.Router();

const {
  signup,
  login,
  refreshAccessToken,
  getAllUsers
} = require("../controller/auth");

router.post("/signup", signup);

router.post("/login", login);

router.post("/refresh-token", refreshAccessToken);

router.get("/users", getAllUsers);

module.exports = router;