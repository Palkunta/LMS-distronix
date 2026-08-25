const Joi = require("joi");


const createRecordSchema = Joi.object({

    user_id: Joi.number()
        .integer()
        .positive()
        .required(),

    book_copy_id: Joi.number()
        .integer()
        .positive()
        .required(),

    borrow_date: Joi.date()
        .optional(),

    due_date: Joi.date()
        .required(),

    return_date: Joi.date()
        .optional(),

    status: Joi.string()
        .valid(
            "borrowed",
            "returned"
        )
        .optional()

});


const updateRecordSchema = Joi.object({

    user_id: Joi.number()
        .integer()
        .positive(),

    book_copy_id: Joi.number()
        .integer()
        .positive(),

    borrow_date: Joi.date(),

    due_date: Joi.date(),

    return_date: Joi.date(),

    status: Joi.string()
        .valid(
            "borrowed",
            "returned"
        )

}).min(1);


module.exports = {
    createRecordSchema,
    updateRecordSchema
};