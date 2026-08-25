const { Payment } = require("../models");

const getAllPayments = async () => {
    return await Payment.findAll();
};

const getPaymentById = async (id) => {
    return await Payment.findByPk(id);
};

const createPayment = async (paymentData) => {
    return await Payment.create(paymentData);
};

const updatePayment = async (id, paymentData) => {
    const payment = await Payment.findByPk(id);

    if (!payment) {
        return null;
    }

    await payment.update(paymentData);

    return payment;
};

const deletePayment = async (id) => {
    const payment = await Payment.findByPk(id);

    if (!payment) {
        return null;
    }

    await payment.destroy();

    return payment;
};

module.exports = {
    getAllPayments,
    getPaymentById,
    createPayment,
    updatePayment,
    deletePayment
};