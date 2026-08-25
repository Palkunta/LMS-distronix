const Joi = require("joi");


const createUserSchema = Joi.object({

    name: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    username: Joi.string()
        .trim()
        .min(3)
        .max(50)
        .required(),

    email: Joi.string()
        .trim()
        .email()
        .max(150)
        .required(),

    password: Joi.string()
        .min(6)
        .max(100)
        .required(),

    role_id: Joi.number()
        .integer()
        .positive()
        .required(),

    registration_date: Joi.date()
        .optional()

});


const updateUserSchema = Joi.object({

    name: Joi.string()
        .trim()
        .min(2)
        .max(100),

    username: Joi.string()
        .trim()
        .min(3)
        .max(50),

    email: Joi.string()
        .trim()
        .email()
        .max(150),

    password: Joi.string()
        .min(6)
        .max(100),

    role_id: Joi.number()
        .integer()
        .positive(),

    registration_date: Joi.date()

}).min(1);


module.exports = {
    createUserSchema,
    updateUserSchema
};