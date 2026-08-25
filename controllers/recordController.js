const recordService = require("../services/recordService");




const getRecords = async (req, res, next) => {
    try {
        const records = await recordService.getAllRecords();

        res.status(200).json({
            success: true,
            data: records
        });

    } catch (error) {
        next(error);
    }
};


const getRecordById = async (req, res, next) => {
    try {
        const record = await recordService.getRecordById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Record not found"
            });
        }

        res.status(200).json({
            success: true,
            data: record
        });

    } catch (error) {
        next(error);
    }
};


const createRecord = async (req, res, next) => {
    try {
        const record = await recordService.createRecord(req.body);

        res.status(201).json({
            success: true,
            data: record
        });

    } catch (error) {
        next(error);
    }
};


const updateRecord = async (req, res, next) => {
    try {
        const record = await recordService.updateRecord(
            req.params.id,
            req.body
        );

        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Record not found"
            });
        }

        res.status(200).json({
            success: true,
            data: record
        });

    } catch (error) {
        next(error);
    }
};


const deleteRecord = async (req, res, next) => {
    try {
        const record = await recordService.deleteRecord(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Record not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Record deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

const borrorwBook = async ( req , res , next ) => {

    try {

        const { user_id , book_id } = req.body ;

        if(!user_id || !book_id) {
            return res.status(400).json({
                success : false ,
                message :"user_id and book_id are required"
            });
        }

        const record = await recordService.borrorwBook( user_id , book_id );

        res.status(201).json({
            success : true , 
            message : "Book borrowed successfully",
            data : record 
        });
    }

    catch ( error ) {
        if (error.message === "User not found") {

            return res.status(404).json({
                success: false,
                message: error.message
            });
        }
         if (error.message === "Book not found") {

            return res.status(404).json({
                success: false,
                message: error.message
            });
        }
        if (error.message === "No available copy of this book") {

            return res.status(409).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
}

const returnBook = async ( req , res , next ) => {

    try {

        const record = await recordService.returnBook(req.params.id);

        res.status(200).json({
            success : true ,
            message : "Book returned successfully",
            data: {
                record,
                fine_amount: record.fine_amount
            }
        })
    } catch ( err ) {

        if( err.message === 'Record not found') {

            return res.status(404).json({
                success : false ,
                message : err.message
            });
        }
        if( err.message === 'Book has already been returned') {

            return res.status(409).json({
                success : false ,
                message : err.message
            });
        }
        if( err.message === 'Book copy not found') {

            return res.status(404).json({
                success : false ,
                message : err.message
            });
        }

        next(err);
    }
}


module.exports = {
    getRecords,
    getRecordById,
    createRecord,
    updateRecord,
    deleteRecord,
    borrorwBook,
    returnBook
};