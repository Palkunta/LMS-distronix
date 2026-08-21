'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('books', {

      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      title: {
        type: Sequelize.STRING(255),
        allowNull: false
      },

      isbn: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true
      },

      author: {
        type: Sequelize.STRING(255),
        allowNull: false
      },

      subject: {
        type: Sequelize.STRING(100),
        allowNull: true
      },

      publication_date: {
        type: Sequelize.DATEONLY,
        allowNull: true
      }

    });

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('books');
  }
};
