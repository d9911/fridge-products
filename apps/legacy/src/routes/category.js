const router = require('express').Router();
const { fn, col } = require('sequelize');

const { Category, Product } = require('../db');
const { requireAuth } = require('../middlewares/auth');

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      attributes: ['id', 'name', [fn('COUNT', col('Products.id')), 'count']],
      include: [{ model: Product, attributes: [] }],
      group: ['Category.id'],
      order: [['id', 'ASC']],
      raw: true,
    });
    res.render('categories', { title: 'Категории', categories });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
