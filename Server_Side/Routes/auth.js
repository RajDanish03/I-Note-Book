const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const User = require("../Model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
var fetchUser = require("../Middleware/fetchUser");

// 1 Rout for Singup User And Get JWT token Post - /signup
router.post(
  "/signup",

  // Validations Of User Data
  
  [
    body("name", "Enter a valid name").isLength({ min: 3 }),
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password must be at least 5 characters").isLength({ min: 5 }),
  ],
  async (req, res) => {
    //  Validation result
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {

      //  Destructure body

      const { name, email, password } = req.body;

      //Check User Is already Register OR Not --

      let user = await User.findOne({ email: email });
      if (user) {
        return res.status(400).json({ error: "User Already Registerd" })
      }
      //Hashing And Salting 

      let salt = await bcrypt.genSalt(10);
      let hashPassword = await bcrypt.hash(password, salt);

      // 3️⃣ Create user

      user = new User({ name, email, password: hashPassword });

      //  Save user

      await user.save();

      // Secret String JWT

      let JWT_Secret = "@RajDanish@"
      let token = jwt.sign({ user: user.id }, JWT_Secret);

      //  Success response

      res.json({ token }) //remove this after complete project

    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Internal Server Error",
      });
    }
  }
);

// 2 Rout for Login and Authentication User And Get JWT token Post - /login

router.post("/login",

  // Validatons Of email And Password
  [
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password must be at least 5 characters").isLength({ min: 5 }),
  ],
    async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      let { email, password } = req.body;
      let user = await User.findOne({ email: email });
      if (!user) {
        return res.status(404).send("User Not Found");
      };
      const isMacth = await bcrypt.compare(password, user.password);
      if (!isMacth) {
        return res.status(401).send("Email Or Password Not Macth");
      };

      //Auth Token After Login

      let JWT_Secret = "@RajDanish@"
      let token = jwt.sign({ id: user.id }, JWT_Secret);

      res.json({ authToken: token });

      // return res.status(200).send("User Login Successfullt");

    } catch (err) {
      if (err) {
        return res.status(500).send("Internal Server Error")
      }
    }
  });

//3 Rout for Get Loggedin User Info Post- /getuser
router.post("/getuser", fetchUser, async (req, res) => {
  try {
    let Userid = req.user.id;
    let user = await User.findById(Userid).select("-password");
    return res.send(user)
  } catch (err) {
    if (err) {
      return res.status(500).send("Internal Server Error")
    }
  }
});

module.exports = router;
