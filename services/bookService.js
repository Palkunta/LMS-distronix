const { Book } = require("../models");
const { Op }  = require("sequelize");


async function getAllBooks(queryParams = {}) {

    const {
        search,
        subject,
        publication_date,
        sort = 'id',
        order = 'asc',
        page = 1 ,
        limit = 10
    } = queryParams;

    // SEARCH

    const where = {};

    if(search) {

        where[Op.or] = [
            {
                title : {
                    [Op.iLike]: `%${search}%`
                }
            },
            {
                author : {
                    [Op.iLike]: `%${search}%`
                }
            },
            {
                isbn: {
                    [Op.iLike]: `%${search}%`
                }
            },
            {
                subject: {
                    [Op.iLike]: `%${search}%`
                }
            }
        ];
    }

    // Filter By subject 

    if (subject) {

        where.subject = {
            [Op.iLike]: subject
        };

    }


    // FILTER BY PUBLICATION DATE

    if (publication_date) {

        where.publication_date = publication_date;

    }



    // SORT 

    const allowedSortFields = [
        "id",
        "title",
        "author",
        "isbn",
        "subject",
        "published_date"
    ];

    const safeSort = allowedSortFields.includes(sort) ? sort : "id";

    const safeOrder = order.toLowerCase() === "desc" ? "DESC": "ASC";

    // pagination

    const pageNumber = Math.max(
        parseInt(page) || 1,
        1
    );


    const limitNumber = Math.min(
        Math.max(parseInt(limit) || 10, 1),
        100
    );

    const offset = (pageNumber - 1) * limitNumber;

    // database query

    const result = await Book.findAndCountAll({
        where,
        order : [
            [safeSort,safeOrder]
        ],
        limit : limitNumber,
        offset : offset
    })

    // const books = await Book.findAll();

    return {

        books: result.rows,

        pagination: {

            total: result.count,

            page: pageNumber,

            limit: limitNumber,

            totalPages: Math.ceil(
                result.count / limitNumber
            )

        }
    }
}

const getBookById = async (id) => {

    return await Book.findByPk(id);

}

const createBook = async (book) => {

    return await Book.create(book);

}

const updateBook = async (id , data) => {

    const book = await Book.findByPk(id);

    if(!book) {
        return null ;
    }

    await book.update(data);

    return book ;

};

const deleteBook = async (id) => {

    const book = await Book.findByPk(id);

    if( !book ) return null ;

    await book.destroy();

    return book;

};



module.exports = {
    getAllBooks,
    getBookById,
    updateBook,
    createBook,
    deleteBook
};