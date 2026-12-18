// Demo fridge: one demo user and products with expiry dates around today,
// so the dashboard has something to show right after `make seed`.
const bcrypt = require('bcryptjs');

const DEMO_USER = { name: 'Demo', email: 'demo@fridge.local', password: 'demo' };
const DAY_MS = 24 * 60 * 60 * 1000; // one day, ms

// [name, description, category, quantity, price, expires in days, added days ago, owner]
const PRODUCTS = [
  ['Молоко 3,2%', 'Пастеризованное, 1 л', 'молочные продукты', 2, 89, 2, 1, 'demo'],
  ['Кефир', '1%, 900 мл', 'молочные продукты', 1, 74, 0, 4, 'demo'],
  ['Сыр гауда', 'Брусок 300 г', 'молочные продукты', 1, 349, 18, 6, 'demo'],
  ['Йогурт греческий', 'Без сахара', 'молочные продукты', 4, 65, -1, 9, 'demo'],
  ['Эклеры', 'Коробка из 6 штук', 'сладости', 6, 45, 1, 1, 'admin'],
  ['Шоколад горький', '72%, 100 г', 'сладости', 3, 119, 120, 14, 'demo'],
  ['Помидоры черри', '250 г', 'овощи', 2, 159, 3, 2, 'demo'],
  ['Огурцы', 'Грунтовые, 1 кг', 'овощи', 1, 129, 5, 3, 'demo'],
  ['Брокколи', 'Свежая, 400 г', 'овощи', 1, 139, -3, 11, 'demo'],
  ['Яблоки', 'Голден, 1 кг', 'фрукты', 1, 119, 12, 5, 'demo'],
  ['Бананы', 'Связка', 'фрукты', 5, 22, 4, 2, 'admin'],
  ['Клубника', '500 г', 'фрукты', 1, 299, 1, 0, 'demo'],
  ['Куриное филе', 'Охлаждённое, 800 г', 'мясо', 1, 389, 2, 1, 'demo'],
  ['Говяжий фарш', '500 г', 'мясо', 1, 329, 6, 0, 'demo'],
  ['Колбаса докторская', '400 г', 'мясо', 1, 279, 9, 7, 'admin'],
  ['Песто', 'Соус, 190 г', 'что-то еще', 1, 249, 30, 20, 'demo'],
  ['Яйца С1', '10 штук', 'что-то еще', 10, 12, 14, 8, 'demo'],
];

const isoDate = (offsetDays) => new Date(Date.now() + offsetDays * DAY_MS).toISOString().slice(0, 10);

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const password = await bcrypt.hash(DEMO_USER.password, Number(process.env.SALT_ROUNDS ?? 10));
    await queryInterface.bulkInsert('Users', [{ name: DEMO_USER.name, email: DEMO_USER.email, password, createdAt: now, updatedAt: now }]);

    const [users] = await queryInterface.sequelize.query('SELECT id, email FROM "Users" ORDER BY id');
    const [categories] = await queryInterface.sequelize.query('SELECT id, name FROM "Categories"');
    const demoId = users.find((u) => u.email === DEMO_USER.email).id;
    const adminId = users[0].id;
    const categoryId = (name) => categories.find((c) => c.name === name)?.id ?? null;

    await queryInterface.bulkInsert(
      'Products',
      PRODUCTS.map(([name, describe, category, quantity, price, expiresIn, addedAgo, owner]) => {
        const added = new Date(Date.now() - addedAgo * DAY_MS);
        return {
          name,
          describe,
          img: null,
          quantity,
          price,
          expires_at: isoDate(expiresIn),
          category_id: categoryId(category),
          user_id: owner === 'demo' ? demoId : adminId,
          createdAt: added,
          updatedAt: added,
        };
      }),
    );
  },

  async down(queryInterface) {
    const [rows] = await queryInterface.sequelize.query('SELECT id FROM "Users" WHERE email = ?', { replacements: [DEMO_USER.email] });
    await queryInterface.bulkDelete('Products', { name: PRODUCTS.map((p) => p[0]) });
    if (rows[0]) await queryInterface.bulkDelete('Users', { id: rows[0].id });
  },
};
