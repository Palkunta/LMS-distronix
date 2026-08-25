const Joi = require("joi");


const createPaymentSchema = Joi.object({

    record_id: Joi.number()
        .integer()
        .positive()
        .required(),

    amount: Joi.number()
        .positive()
        .precision(2)
        .required(),

    payment_date: Joi.date()
        .optional(),

    status: Joi.string()
        .valid(
            "paid",
            "pending",
            "failed"
        )
        .optional()

});


const updatePaymentSchema = Joi.object({

    record_id: Joi.number()
        .integer()
        .positive(),

    amount: Joi.number()
        .positive()
        .precision(2),

    payment_date: Joi.date(),

    status: Joi.string()
        .valid(
            "paid",
            "pending",
            "failed"
        )

}).min(1);


module.exports = {
    createPaymentSchema,
    updatePaymentSchema
};