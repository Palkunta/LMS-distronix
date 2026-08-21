'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('records', {

      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },

      book_copy_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'book_copies',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },

      borrow_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },

      due_date: {
        type: Sequelize.DATE,
        allowNull: false
      },

      return_date: {
        type: Sequelize.DATE,
        allowNull: true
      },

      status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: 'borrowed'
      }

    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('records');
  }
};
