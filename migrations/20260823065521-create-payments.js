'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('payments', {

      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      record_id: {
        type: Sequelize.INTEGER,
        allowNull: false,

        references: {
          model: 'records',
          key: 'id'
        },

        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },

      amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },

      payment_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },

      status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: 'paid'
      }

    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('payments');
  }
};
