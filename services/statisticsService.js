const { User , Book , BookCopy , Record , LoginLog ,sequelize} = require("../models");
const loginlog = require("../models/loginlog");
// const {sequelize} = require("sequelize");

const getStatistics = async () => {
    // 1. Highest Lent Books 

    const highestLentBooks = await Book.findOne({

        attributes : [
            "id",
            "title",
            [
                sequelize.fn(
                    "COUNT",
                    sequelize.col("BookCopies->Records.id")
                ),
                "lent_count"
            ]
        ],

        include : [

            {
                model: BookCopy,
                attributes: [],
                include: [
                    {
                        model: Record,
                        attributes: []
                    }
                ]
            }
        ],

        group: [
            "Book.id"
        ],

        order: [
            [
                sequelize.literal(
                    'COUNT("BookCopies->Records"."id")'
                ),
                "DESC"
            ]
        ],

        subQuery: false

    });
  

    // 2. Most Active User
    const mostActiveUser = await User.findOne({

        attributes: [
            "id",
            "name",
            "username",
            [
                sequelize.fn(
                    "COUNT",
                    sequelize.col("LoginLogs.id")
                ),
                "login_count"
            ]
        ],

        include: [

            {
                model: LoginLog ,
                attributes: []
            }

        ],

        group: [
            "User.id"
        ],

        order: [
            [
                sequelize.literal(
                    'COUNT("LoginLogs"."id")'
                ),
                "DESC"
            ]
        ],

        subQuery: false

    });

    // 3. Oldest Book

    const oldestBook =  await Book.findOne({
        order : [
            ['publication_date','ASC']
        ]
    });

    // 4. Newest Book 

    const newestBook = await Book.findOne({

        order: [
            ["publication_date", "DESC"]
        ]

    });

    // 5. Most Available Book 

    const mostAvailableBook = await Book.findOne({

        attributes: [
            "id",
            "title",
            [
                sequelize.fn(
                    "COUNT",
                    sequelize.col("BookCopies.id")
                ),
                "available_copies"
            ]
        ],

        include: [

            {
                model: BookCopy,
                attributes: [],

                where: {
                    status: "available"
                }

            }

        ],

        group: [
            "Book.id"
        ],

        order: [
            [
                sequelize.literal(
                    'COUNT("BookCopies"."id")'
                ),
                "DESC"
            ]
        ],

        subQuery: false

    });

    // 6. Total Users

    const totalUsers = await User.count();

    // 7. Total Books 
    
    const totalBooks = await Book.count();

    // 8. Total lent Books 

    const totalLentBooks = await BookCopy.count({
        where : {
            status : 'borrowed'
        }
    });

    return {
        totalBooks,
        totalUsers,
        totalLentBooks,
        highestLentBooks,
        mostActiveUser,
        oldestBook,
        newestBook,
        mostAvailableBook
    };

};


module.exports ={ getStatistics};

