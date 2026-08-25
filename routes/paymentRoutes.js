const express = require("express");

const paymentController = require("../controllers/paymentController");

const validate = require("../middleware/validate");

const {
    createPaymentSchema,
    updatePaymentSchema
} = require("../validators/paymentValidator");


const router = express.Router();

router.get("/", paymentController.getPayments);
router.get("/:id", paymentController.getPaymentById);

router.post("/", validate(createPaymentSchema) , paymentController.createPayment);


router.put("/:id", validate(updatePaymentSchema), paymentController.updatePayment);
router.delete("/:id", paymentController.deletePayment);

module.exports = router;