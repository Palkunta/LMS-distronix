'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      
      Payment.belongsTo(models.Record, {
        foreignKey: 'record_id'
      });
      
    }
  }
  Payment.init({
    record_id: DataTypes.INTEGER,
    amount: DataTypes.DECIMAL,
    payment_date: DataTypes.DATE,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Payment',
    tableName : 'payments',
    underscored : true ,
    timestamps : false 
  });
  return Payment;
};