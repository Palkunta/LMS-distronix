const Joi = require("joi");


const createBookSchema = Joi.object({

    title: Joi.string()
        .trim()
        .min(1)
        .max(255)
        .required(),

    isbn: Joi.string()
        .trim()
        .max(50)
        .required(),

    author: Joi.string()
        .trim()
        .min(1)
        .max(150)
        .required(),

    subject: Joi.string()
        .trim()
        .min(1)
        .max(150)
        .required(),

    publication_date: Joi.date()
        .required()

});


const updateBookSchema = Joi.object({

    title: Joi.string()
        .trim()
        .min(1)
        .max(255),

    isbn: Joi.string()
        .trim()
        .max(50),

    author: Joi.string()
        .trim()
        .min(1)
        .max(150),

    subject: Joi.string()
        .trim()
        .min(1)
        .max(150),

    publication_date: Joi.date()

}).min(1);


module.exports = {
    createBookSchema,
    updateBookSchema
};