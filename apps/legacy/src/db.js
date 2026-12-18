// Sequelize models over the schema that apps/api migrates. This app never changes the schema.
const { DataTypes, Model, Sequelize } = require('sequelize');

const { env } = require('./config');

// Without DATABASE_URL (tests) Sequelize still builds; it only fails on the first query.
const sequelize = new Sequelize(env.DATABASE_URL || 'postgres://localhost:1/none', { dialect: 'postgres', logging: false });

class User extends Model {}
User.init({ name: DataTypes.STRING, email: DataTypes.STRING, password: DataTypes.STRING, age: DataTypes.INTEGER }, { sequelize, modelName: 'User' });

class Category extends Model {}
Category.init({ name: DataTypes.STRING, user_id: DataTypes.INTEGER }, { sequelize, modelName: 'Category' });

class Product extends Model {}
Product.init(
  {
    name: DataTypes.STRING,
    describe: DataTypes.STRING,
    img: DataTypes.TEXT,
    user_id: DataTypes.INTEGER,
    category_id: DataTypes.INTEGER,
    expires_at: DataTypes.DATEONLY,
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
    price: DataTypes.DECIMAL(10, 2),
  },
  { sequelize, modelName: 'Product' },
);

// The 2022 code used foreignKey 'id' here, which joined the wrong rows.
Product.belongsTo(Category, { foreignKey: 'category_id' });
Product.belongsTo(User, { foreignKey: 'user_id', as: 'owner' });
Category.hasMany(Product, { foreignKey: 'category_id' });

module.exports = { sequelize, User, Category, Product };
