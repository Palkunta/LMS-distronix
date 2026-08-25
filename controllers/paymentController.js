const paymentService = require("../services/paymentService");

const getPayments = async (req, res, next) => {
    try {
        const payments = await paymentService.getAllPayments();

        res.status(200).json({
            success: true,
            data: payments
        });

    } catch (error) {
        next(error);
    }
};


const getPaymentById = async (req, res, next) => {
    try {
        const payment = await paymentService.getPaymentById(req.params.id);

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        res.status(200).json({
            success: true,
            data: payment
        });

    } catch (error) {
        next(error);
    }
};


const createPayment = async (req, res, next) => {
    try {
        const payment = await paymentService.createPayment(req.body);

        res.status(201).json({
            success: true,
            data: payment
        });

    } catch (error) {
        next(error);
    }
};


const updatePayment = async (req, res, next) => {
    try {
        const payment = await paymentService.updatePayment(
            req.params.id,
            req.body
        );

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        res.status(200).json({
            success: true,
            data: payment
        });

    } catch (error) {
        next(error);
    }
};


const deletePayment = async (req, res, next) => {
    try {
        const payment = await paymentService.deletePayment(req.params.id);

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Payment deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getPayments,
    getPaymentById,
    createPayment,
    updatePayment,
    deletePayment
};