'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.bulkInsert('books',[
    {
        title: 'Clean Code',
        isbn: '9780132350884',
        author: 'Robert C. Martin',
        subject: 'Software Engineering',
        publication_date: '2008-08-01'
      },

      {
        title: 'Database System Concepts',
        isbn: '9780078022159',
        author: 'Abraham Silberschatz',
        subject: 'Database',
        publication_date: '2019-01-01'
      },

      {
        title: 'The Pragmatic Programmer',
        isbn: '9780135957059',
        author: 'David Thomas',
        subject: 'Programming',
        publication_date: '2019-09-13'
      },

      {
        title: 'JavaScript: The Good Parts',
        isbn: '9780596517748',
        author: 'Douglas Crockford',
        subject: 'JavaScript',
        publication_date: '2008-05-01'
      },

      {
        title: 'Node.js Design Patterns',
        isbn: '9781839214110',
        author: 'Mario Casciaro',
        subject: 'Node.js',
        publication_date: '2020-02-25'
      }

    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('books', null, {});
  }
};
