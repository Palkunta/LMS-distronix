const { Role } = require("../models");


const authorizeRoles = (...allowedRoles) => {

    return async (req, res, next) => {

        try {

            // User must already be authenticated
            
            if (!req.user) {

                return res.status(401).json({
                    success: false,
                    message: "Authentication required"
                });

            }


            // Find the user's role
            const role = await Role.findByPk(req.user.role_id);


            if (!role) {

                return res.status(403).json({
                    success: false,
                    message: "User role not found"
                });

            }


            // Check whether user's role is allowed
            if (!allowedRoles.includes(role.name)) {

                return res.status(403).json({
                    success: false,
                    message: "You do not have permission to perform this action"
                });

            }


            // Role is allowed
            next();

        } catch (error) {

            next(error);

        }

    };

};


module.exports = authorizeRoles;