const express = require("express");

const authController =
    require("../controllers/authController");

const validate = require("../middleware/validate");
const { loginSchema , refreshTokenSchema } = require("../validators/authValidator");

const router = express.Router();



router.post("/login", validate(loginSchema) ,authController.login);

router.post('/refresh', validate(refreshTokenSchema) , authController.refreshToken);

router.post("/logout", validate(refreshTokenSchema) , authController.logout);


module.exports = router;