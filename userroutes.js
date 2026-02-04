const express = require("express");
const router = express.Router();

const { register, login } = require("../contollers/controller");
const auth = require("../middleware/authmiddleware");

console.log("User routes loaded ✅");

router.post("/register", register);
router.post("/login", login);

router.get("/dashboard", auth, (req, res) => {
  res.json({
    msg: "Dashboard data",
    user: req.user
  });
});
router.get("/test", (req,res)=>{
  res.send("WORKING ✅");
});


module.exports = router;
