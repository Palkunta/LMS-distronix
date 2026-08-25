'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.bulkInsert( 'records' , [

      // lets say , std1 currently has CLEAN_CODE copy #1
      {
        user_id : 2,
        book_copy_id: 1,
        borrow_date: new Date('2026-08-20'),
        due_date: new Date('2026-09-03'),
        return_date : null ,
        status : 'borrowed'
      },

      // Student 2 currently has Database System Concepts Copy #1
      {
        user_id: 3,
        book_copy_id: 4,
        borrow_date: new Date('2026-08-21'),
        due_date: new Date('2026-09-04'),
        return_date: null,
        status: 'borrowed'
      },

      // Faculty member borrowed and returned a book
      {
        user_id: 4,
        book_copy_id: 6,
        borrow_date: new Date('2026-08-10'),
        due_date: new Date('2026-08-24'),
        return_date: new Date('2026-08-20'),
        status: 'returned'
      }

    ]);

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('records', null, {});
  }
};
