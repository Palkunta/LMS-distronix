const bookCopyService = require("../services/bookCopyService");


const getBookCopies = async (req, res, next) => {

    try {

        const bookCopies = await bookCopyService.getAllBookCopies();

        res.status(200).json({
            success: true,
            data: bookCopies
        });

    } catch (error) {

        next(error);

    }
};


const getBookCopyById = async (req, res, next) => {

    try {

        const bookCopy = await bookCopyService.getBookCopyById(
            req.params.id
        );

        if (!bookCopy) {

            return res.status(404).json({
                success: false,
                message: "Book copy not found"
            });

        }

        res.status(200).json({
            success: true,
            data: bookCopy
        });

    } catch (error) {

        next(error);

    }
};


const createBookCopy = async (req, res, next) => {

    try {

        const bookCopy = await bookCopyService.createBookCopy(
            req.body
        );

        res.status(201).json({
            success: true,
            data: bookCopy
        });

    } catch (error) {

        next(error);

    }
};


const updateBookCopy = async (req, res, next) => {

    try {

        const bookCopy = await bookCopyService.updateBookCopy(
            req.params.id,
            req.body
        );

        if (!bookCopy) {

            return res.status(404).json({
                success: false,
                message: "Book copy not found"
            });

        }

        res.status(200).json({
            success: true,
            data: bookCopy
        });

    } catch (error) {

        next(error);

    }
};


const deleteBookCopy = async (req, res, next) => {

    try {

        const bookCopy = await bookCopyService.deleteBookCopy(
            req.params.id
        );

        if (!bookCopy) {

            return res.status(404).json({
                success: false,
                message: "Book copy not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Book copy deleted successfully"
        });

    } catch (error) {

        next(error);

    }
};


module.exports = {
    getBookCopies,
    getBookCopyById,
    createBookCopy,
    updateBookCopy,
    deleteBookCopy
};