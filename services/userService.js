const { User } = require("../models");
const {Op} = require("sequelize");

const bcrypt = require("bcrypt");

const getAllUsers = async (queryParams = {}) => {

    const {
        search,
        role_id,
        registration_date,
        sort = 'id',
        order = 'asc',
        page = 1 ,
        limit = 10
    } = queryParams ;

    // Search 

    const where = {} ;

    if( search ) {
        where[Op.or] = [
            {
                name : {
                    [Op.iLike] : `%${search}%`
                }
            },
            {
                username : {
                    [Op.iLike] : `%${search}%`
                }
            },
            {
                email: {
                    [Op.iLike]: `%${search}%`
                }
            }
        ];
    }

    // Filter by Role 

    if( role_id ) {
        where.role_id = role_id;
    }


    // Filter by Registration Date 

    if (registration_date) {

        const startDate = new Date(
            `${registration_date}T00:00:00`
        );

        const endDate = new Date(
            `${registration_date}T00:00:00`
        );

        endDate.setDate(
            endDate.getDate() + 1
        );

        where.registration_date = {

            [Op.gte]: startDate,

            [Op.lt]: endDate

        };

}

    // Sort 

    const allowedSortFields = [
        "id",
        "name",
        "username",
        "email",
        "role_id",
        "registration_date"
    ];

    const safeSort =
        allowedSortFields.includes(sort)
            ? sort
            : "id";

    const safeOrder =
        order.toLowerCase() === "desc"
            ? "DESC"
            : "ASC";

    // pagination

    const pageNumber = Math.max(
        parseInt(page) || 1,
        1
    );

    const limitNumber = Math.min(
        Math.max(parseInt(limit) || 10, 1),
        100
    );

    const offset =
        (pageNumber - 1) * limitNumber;


    // Database query 

    const result = await User.findAndCountAll({

        where,

        attributes: {
            exclude: ["password"]
        },

        order: [
            [safeSort, safeOrder]
        ],

        limit: limitNumber,

        offset

    });

    return {

        users: result.rows,

        pagination: {

            total: result.count,

            page: pageNumber,

            limit: limitNumber,

            totalPages: Math.ceil(
                result.count / limitNumber
            )

        }

    };
}

const getUserById = async (id) => {
    return await User.findByPk(id);
}

const createUser = async (userData) => {

    const hashedPwd = await bcrypt.hash(
        userData.password,
        10
    );

    const user = await User.create({
        ...userData,
        password : hashedPwd
    })
    return user;
};

const updateUser = async (id, userData) => {
    const user = await User.findByPk(id);

    if (!user) {
        return null;
    }

    await user.update(userData);

    return user;
};

const deleteUser = async (id) => {
    const user = await User.findByPk(id);

    if (!user) {
        return null;
    }

    await user.destroy();

    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};