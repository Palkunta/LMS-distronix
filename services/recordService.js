const { Record, User , Book , BookCopy } = require("../models");

const getAllRecords = async () => {
    return await Record.findAll();
};

const getRecordById = async (id) => {
    return await Record.findByPk(id);
};

const createRecord = async (recordData) => {
    return await Record.create(recordData);
};

const updateRecord = async (id, recordData) => {
    const record = await Record.findByPk(id);

    if (!record) {
        return null;
    }

    await record.update(recordData);

    return record;
};

const deleteRecord = async (id) => {
    const record = await Record.findByPk(id);

    if (!record) {
        return null;
    }

    await record.destroy();

    return record;
};

const borrorwBook = async ( userId , bookId ) => {

    const transaction = await Record.sequelize.transaction();

    try {
        // 1. Check User
        const user = await User.findByPk(userId , {transaction} );

        if( !user ) {
            throw new Error('User not found');
        }

        // 2. Check Book exist or not
        const book = await Book.findByPk(bookId , {transaction} );

        if(!book) throw new Error("Book not found");

        // 3. Book found. Lets find an available copy of the book
        const bookcopy = await BookCopy.findOne({
            where : {
                book_id : bookId,
                status : 'available'
            },
            transaction,
            lock : transaction.LOCK.UPDATE
        });

        if(!bookcopy) throw new Error("No available copy of this book");

        // 4. Calculate due date

        const borrowDate = new Date() ;

        const dueDate = new Date(borrowDate);
        dueDate.setDate(dueDate.getDate() + 14 );

        // 5. Create borrowing Record 

        const record = await Record.create({
            user_id : userId,
            book_copy_id : bookcopy.id,
            borrow_date : borrowDate,
            due_date : dueDate,
            return_date : null,
            status : "borrowed",
            fine_amount : 0
        },{
            transaction
        });

        // 6. mark copy as borrowed from available

        await bookcopy.update({
            status : "borrowed"
        }, {transaction});

        // 7. Everything succeeded

        await transaction.commit();

        return record;

    } catch(err) {

        // something failed --> undo / rollback

        await transaction.rollback();

        throw err ;
    }
}

const returnBook = async (recordId) => {

    const transaction = await Record.sequelize.transaction();

    try {

        // 1. find the borrowing Record 

        const record = await Record.findByPk(recordId , {
            transaction,
            lock : transaction.LOCK.UPDATE
        });

        if(!record)throw new Error('Record not found');

        // 2. we can return the book , only if the status(record) is 'borrorwed'

        if(record.status !== 'borrowed') throw new Error("Book has already been returned");

        // 3. find the bookCopy

        const bookCopy = await BookCopy.findByPk(
            record.book_copy_id,
            {
                transaction,
                lock : transaction.LOCK.UPDATE
            }
        );

        if(!bookCopy) {
            throw new Error('Book copy not found');
        }


        // 4. current return Date
        const returnDate = new Date();

        // 5. calculate fine

        let fineAmt = 0 ;

        if( returnDate > record.due_date){
            const differenceInMilliseconds =
                returnDate - new Date(record.due_date);

            const overdueDays = Math.ceil(
                differenceInMilliseconds /
                (1000 * 60 * 60 * 24)
            );
            const finePerDay =
                Number(process.env.FINE_PER_DAY || 10);

            fineAmt = overdueDays * finePerDay;
        }

        // 4. Update the record...

        await record.update({
            return_date: returnDate,
            status: "returned",
            fine_amount: fineAmt
        }, {
            transaction
        });
        // 5. that specific bookCopy <--- Available now

        await bookCopy.update({
            status : 'available'
        },{
            transaction
        });

        // if we reach at this stage --> lets commit

        await transaction.commit();

        return record ;
    }

    catch ( error ) {

        // There is an error while the transaction was going on <---- rollback

        await transaction.rollback();

        throw error;

    }
}

module.exports = {
    getAllRecords,
    getRecordById,
    createRecord,
    updateRecord,
    deleteRecord,
    borrorwBook,
    returnBook
};