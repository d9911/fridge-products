const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {
      // define association here
      this.belongsTo(models.Category, { foreignKey: 'id' });
      this.belongsTo(models.User, { foreignKey: 'id' });
    }
  }
  Product.init(
    {
      name: DataTypes.STRING,
      describe: DataTypes.STRING,
      img: DataTypes.TEXT,
      user_id: DataTypes.INTEGER,
      category_id: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Product',
    },
  );
  return Product;
};
