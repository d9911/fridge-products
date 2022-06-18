module.exports = {
  async up(queryInterface, Sequelize) {
    const categorie = [
      {
        name: 'молочные продукты',

        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'сладости',

        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'овощи',
        user_id: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'фрукты',

        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'мясо',

        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'что-то еще',

        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    await queryInterface.bulkInsert('Categories', categorie, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Categories', null, {});
    await queryInterface.bulkDelete('Users', null, {});
  },
};
