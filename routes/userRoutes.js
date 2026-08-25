const express = require("express");

const userController = require("../controllers/userController");

const validate = require("../middleware/validate");

const {
    createUserSchema ,
    updateUserSchema
} = require("../validators/userValidator");


const router = express.Router();

router.get("/", userController.getUsers);
router.get("/:id", userController.getUserById);
router.post("/", validate(createUserSchema) , userController.createUser);
router.put("/:id", validate(updateUserSchema),  userController.updateUser);
router.delete("/:id", userController.deleteUser);

module.exports = router ;