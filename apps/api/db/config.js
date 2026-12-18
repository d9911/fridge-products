// Connection for sequelize-cli. One DATABASE_URL for every environment.
const base = { use_env_variable: 'DATABASE_URL', dialect: 'postgres', logging: false };
const ssl = process.env.DB_SSL === 'true' ? { dialectOptions: { ssl: { rejectUnauthorized: false } } } : {};

module.exports = {
  development: base,
  test: base,
  production: { ...base, ...ssl },
};
