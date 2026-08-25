const express = require("express");

const recordController = require("../controllers/recordController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


const validate = require("../middleware/validate");

const {
    createRecordSchema,
    updateRecordSchema
} = require("../validators/recordValidator");


const router = express.Router();



router.post(
    '/borrow',
    authMiddleware, 
    authorizeRoles("Student","Faculty"),
     recordController.borrorwBook
);

router.post(
    '/:id/return' , 
    authMiddleware, 
    authorizeRoles("Student","Faculty"),
    recordController.returnBook
);


router.get("/", recordController.getRecords);
router.get("/:id", recordController.getRecordById);
router.post("/", validate(createRecordSchema) ,recordController.createRecord);
router.put("/:id", validate(updateRecordSchema) , recordController.updateRecord);
router.delete("/:id", recordController.deleteRecord);


module.exports = router;

