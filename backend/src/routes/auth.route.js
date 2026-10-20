const express = require("express");
const { login, signup, logout, onBoard, auth0Fn } = require("../controllers/auth.controller");
const protectRoute = require("../../middleware/auth.middleware");
const checkAuth0 = require("../../middleware/auth0Check");
const router = express.Router();

router.post("/login", checkAuth0, (req, res) => {
  res.json({
    message: "User authenticated via Auth0",
    user: req.auth, // token payload
  });
});

router.post("/signup", checkAuth0, (req, res) => {
  res.json({
    message: "User signed up via Auth0",
    user: req.auth, // token payload from Auth0
  });
});


router.post("/logout", logout);

router.post("/onboarding", protectRoute ,onBoard)

router.post("/auth0" , auth0Fn)

router.get("/me" , checkAuth0, (req, res) => {
    res.status(200).json({ success: "true", user: req.user });
  })

module.exports = router;

// to do 
// add forgot password and reset password routes
