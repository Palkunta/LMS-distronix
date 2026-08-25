'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Record extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Record.belongsTo(models.User, {
        foreignKey : 'user_id'
      });

      Record.belongsTo(models.BookCopy, {
        foreignKey: 'book_copy_id'
      });

      Record.hasMany(models.Payment, {
        foreignKey:'record_id'
      });
    }
  }
  Record.init({
    user_id: DataTypes.INTEGER,
    book_copy_id: DataTypes.INTEGER,
    borrow_date: DataTypes.DATE,
    due_date: DataTypes.DATE,
    return_date: DataTypes.DATE,
    status: DataTypes.STRING,
    fine_amount : DataTypes.DECIMAL(10,2)
  }, {
    sequelize,
    modelName: 'Record',
    tableName: 'records',
    underscored: true ,
    timestamps : false
  });
  return Record;
};