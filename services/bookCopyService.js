const { BookCopy } = require("../models");


const getAllBookCopies = async () => {

    return await BookCopy.findAll();

};


const getBookCopyById = async (id) => {

    return await BookCopy.findByPk(id);

};


const createBookCopy = async (bookCopyData) => {

    return await BookCopy.create(bookCopyData);

};


const updateBookCopy = async (id, bookCopyData) => {

    const bookCopy = await BookCopy.findByPk(id);

    if (!bookCopy) {
        return null;
    }

    await bookCopy.update(bookCopyData);

    return bookCopy;

};


const deleteBookCopy = async (id) => {

    const bookCopy = await BookCopy.findByPk(id);

    if (!bookCopy) {
        return null;
    }

    await bookCopy.destroy();

    return bookCopy;

};


module.exports = {
    getAllBookCopies,
    getBookCopyById,
    createBookCopy,
    updateBookCopy,
    deleteBookCopy
};