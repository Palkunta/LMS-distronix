'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    const password = await bcrypt.hash('password123' , 10 );

    await queryInterface.bulkInsert('users', [

      {
        name : 'Admin Librarian',
        username : 'librarian' ,
        email : 'librarian@lms.com',
        password : password , 
        role_id : 1 , 
        registration_date : new Date()

      },

      {
        name : 'Kuntal Student',
        username : 'student1',
        email : 'student1@lms.com',
        password : password, 
        role_id : 2 ,
        registration_date : new Date() 
      },
      {
        name: 'Rahul Student',
        username: 'student2',
        email: 'student2@lms.com',
        password: password,
        role_id: 2,
        registration_date: new Date()
      },

      {
        name: 'Priya Faculty',
        username: 'faculty1',
        email: 'faculty1@lms.com',
        password: password,
        role_id: 3,
        registration_date: new Date()
      }

    ]);
  },

  async down (queryInterface, Sequelize) {

    await queryInterface.bulkDelete('users', null, {});
    
  }
};
