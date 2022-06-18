module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'Users',
      [
        {
          name: 'admin',
          email: 'd.99113@gmail.com',
          password:
            '$2b$10$BQ4Qcx5oDekpmSsPaUOIUuhkQEkNPNj5J.1CTRGIMjE5kM1amoBGS',
          age: '24',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  },
};
