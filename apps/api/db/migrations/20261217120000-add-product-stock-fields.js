// Expiry date (TZ R9), quantity and price for the dashboard.
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Products', 'expires_at', { type: Sequelize.DATEONLY });
    await queryInterface.addColumn('Products', 'quantity', { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 });
    await queryInterface.addColumn('Products', 'price', { type: Sequelize.DECIMAL(10, 2) });
  },
  async down(queryInterface) {
    await queryInterface.removeColumn('Products', 'price');
    await queryInterface.removeColumn('Products', 'quantity');
    await queryInterface.removeColumn('Products', 'expires_at');
  },
};
