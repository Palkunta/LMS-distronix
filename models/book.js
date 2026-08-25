'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Book extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {

      Book.hasMany(models.BookCopy, {
          foreignKey: 'book_id'
      });

    }
  }
  Book.init({
    title: DataTypes.STRING,
    isbn: DataTypes.STRING,
    author: DataTypes.STRING,
    subject: DataTypes.STRING,
    publication_date: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Book',
    tableName: 'books',
    underscored:true,
    timestamps:false
  });
  return Book;
};


