'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('book_copies', [

      //Clean-code --> 3 copies
      {
        book_id : 1 ,
        status : 'available'
      },
      {
        book_id: 1,
        status: 'available'
      },
      {
        book_id: 1,
        status: 'available'
      },
       // Database System Concepts - 2 copies
      {
        book_id: 2,
        status: 'available'
      },
      {
        book_id: 2,
        status: 'available'
      },

      // The Pragmatic Programmer - 2 copies
      {
        book_id: 3,
        status: 'available'
      },
      {
        book_id: 3,
        status: 'available'
      },

      // JavaScript: The Good Parts - 1 copy
      {
        book_id: 4,
        status: 'available'
      },

      // Node.js Design Patterns - 2 copies
      {
        book_id: 5,
        status: 'available'
      },
      {
        book_id: 5,
        status: 'available'
      }

    ]);

  },

  async down (queryInterface, Sequelize) {
     await queryInterface.bulkDelete('book_copies', null, {});
  }
};
