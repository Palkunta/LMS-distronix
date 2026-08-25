const statisticsService = require("../services/statisticsService");

const getStatistics = async ( req , res , next ) => {

    try {

        const statistics = await statisticsService.getStatistics();

        res.status(200).json({
            success : true ,
            data : statistics
        });


    } catch ( err ) {

        next(err);

    }
}

module.exports = {
    getStatistics
};