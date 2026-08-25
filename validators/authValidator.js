const Joi = require("joi");


const loginSchema = Joi.object({

    username: Joi.string()
        .trim()
        .required(),

    password: Joi.string()
        .required()

});


const refreshTokenSchema = Joi.object({

    refreshToken: Joi.string()
        .trim()
        .required()

});


module.exports = {
    loginSchema,
    refreshTokenSchema
};