'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BookCopy extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      BookCopy.belongsTo(models.Book, {
        foreignKey: 'book_id'
      });

      BookCopy.hasMany(models.Record, {
        foreignKey: 'book_copy_id'
      });
    }
  }
  BookCopy.init({
    book_id: DataTypes.INTEGER,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'BookCopy',
    tableName: 'book_copies',
    underscored: true,
    timestamps: false
  });
  return BookCopy;
};