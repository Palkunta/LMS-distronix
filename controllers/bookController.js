
const bookService = require("../services/bookService");

async function getBooks( req , res , next ) {

    try {

        const books = await bookService.getAllBooks(req.query);

        res.status(200).json({
            success : true ,
            data : books
        });

    } catch( err ) {

        next(err);

    }
}

const getBookById = async (req, res, next) => {
    try {
        const book = await bookService.getBookById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        res.status(200).json({
            success: true,
            data: book
        });

    } catch (error) {
        next(error);
    }
};

const createBook = async ( req , res , next ) => {
    try {
        const book = await bookService.createBook(req.body);
        res.status(201).json({
            success : true , 
            data : book 
        });
    } catch( err ) {
        next(err);
    }
}

const updateBook = async ( req , res , next ) => {

    try {
        const book = await bookService.updateBook(req.params.id,req.body);
        if(!book){
            return res.status(404).json({
                success: false ,
                message : 'Book not found!!'
            });
        }
        res.status(200).json({
            success: true ,
            data : book 
        });
    } catch( err ) {
        next(err);
    }
}

const deleteBook = async ( req , res , next ) => {
    try {
        const book = await bookService.getBookById(req.params.id);
        
        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        await bookService.deleteBook(req.params.id);


        res.status(200).json({
            success: true,
            message: "Book deleted successfully",
            data : book
        });

    } catch (error) {
        next(error);
    }
};
   

module.exports = {
    getBooks,
    getBookById,
    updateBook,
    createBook,
    deleteBook
};