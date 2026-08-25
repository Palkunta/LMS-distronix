const Joi = require("joi");


const createBookCopySchema = Joi.object({

    book_id: Joi.number()
        .integer()
        .positive()
        .required(),

    status: Joi.string()
        .valid(
            "available",
            "borrowed"
        )
        .required()

});


const updateBookCopySchema = Joi.object({

    book_id: Joi.number()
        .integer()
        .positive(),

    status: Joi.string()
        .valid(
            "available",
            "borrowed"
        )

}).min(1);


module.exports = {
    createBookCopySchema,
    updateBookCopySchema
};