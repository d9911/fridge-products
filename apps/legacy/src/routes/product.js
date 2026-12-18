const router = require('express').Router();
const { Op } = require('sequelize');

const { Category, Product, User } = require('../db');
const { freshness } = require('../helpers');
const { canManage, requireAuth } = require('../middlewares/auth');
const { upload, imageUrl, removeImage } = require('../middlewares/upload');

const include = [
  { model: Category, attributes: ['name'] },
  { model: User, as: 'owner', attributes: ['name'] },
];

/** What a card template needs. */
const toCard = (req, p) => ({
  id: p.id,
  name: p.name,
  describe: p.describe,
  img: p.img,
  quantity: p.quantity,
  price: p.price === null ? null : Number(p.price),
  expires_at: p.expires_at,
  category_id: p.category_id,
  categoryName: p.Category ? p.Category.name : 'без категории',
  ownerName: p.owner ? p.owner.name : '—',
  mine: p.user_id === req.session.userId,
  canManage: canManage(req, p),
});

/** Form fields → columns. Empty strings mean "not set". */
function fields(body) {
  const blank = (v) => (v === undefined || v === '' ? null : v);
  const out = {
    name: String(body.name || '')
      .trim()
      .slice(0, 100),
    describe: blank(
      String(body.describe ?? '')
        .trim()
        .slice(0, 255),
    ),
    category_id: blank(body.category_id) && Number(body.category_id),
    expires_at: /^\d{4}-\d{2}-\d{2}$/.test(body.expires_at || '') ? body.expires_at : null,
    quantity: Math.min(999, Math.max(1, Number(body.quantity) || 1)),
    price: blank(body.price) === null ? null : Math.max(0, Number(body.price) || 0),
  };
  return out;
}

const renderCard = (res, card) =>
  new Promise((resolve, reject) => {
    res.render('partials/product-card', { layout: false, ...card, isAdmin: res.locals.isAdmin }, (err, html) => (err ? reject(err) : resolve(html)));
  });

/** Loads a product and checks ownership on the server (TZ R7). */
async function ownProduct(req, res) {
  const product = await Product.findByPk(req.params.id, { include });
  if (!product) {
    res.status(404).json({ error: 'Продукт не найден' });
    return null;
  }
  if (!canManage(req, product)) {
    res.status(403).json({ error: 'Это не ваш продукт' });
    return null;
  }
  return product;
}

router.use(requireAuth);

router
  .route('/')
  .get(async (req, res, next) => {
    try {
      const q = String(req.query.q || '').trim();
      const categoryId = Number(req.query.category) || null;
      const show = req.query.show === 'all' ? 'all' : 'actual';
      const rows = await Product.findAll({
        include,
        where: {
          ...(q && { name: { [Op.iLike]: `%${q}%` } }),
          ...(categoryId && { category_id: categoryId }),
        },
        order: [
          ['expires_at', 'ASC NULLS LAST'],
          ['createdAt', 'DESC'],
        ],
      });
      // Spoiled food is not shown unless asked for (TZ R9).
      const products = rows.filter((p) => show === 'all' || freshness(p.expires_at) !== 'expired').map((p) => toCard(req, p));
      const category = await Category.findAll({ order: [['id', 'ASC']], raw: true });
      res.render('product', { title: 'Холодильник', products, category, q, categoryId, show, hidden: rows.length - products.length });
    } catch (err) {
      next(err);
    }
  })
  .post(upload.single('image'), async (req, res, next) => {
    try {
      const data = fields(req.body);
      if (!data.name) {
        await removeImage(imageUrl(req.file));
        return res.status(400).json({ error: 'Укажите название' });
      }
      const created = await Product.create({ ...data, img: imageUrl(req.file), user_id: req.session.userId });
      const product = await Product.findByPk(created.id, { include });
      return res.status(201).json({ id: product.id, html: await renderCard(res, toCard(req, product)) });
    } catch (err) {
      return next(err);
    }
  });

// Edit in the modal without a reload (TZ R10, R12): JSON in, the new card HTML out.
router.put('/edit/:id', async (req, res, next) => {
  try {
    const product = await ownProduct(req, res);
    if (!product) return undefined;
    const data = fields(req.body);
    if (!data.name) return res.status(400).json({ error: 'Укажите название' });
    await product.update(data);
    await product.reload({ include });
    return res.json({ id: product.id, html: await renderCard(res, toCard(req, product)) });
  } catch (err) {
    return next(err);
  }
});

// "Съесть" (TZ R3, R6, R7).
router.delete('/:id', async (req, res, next) => {
  try {
    const product = await ownProduct(req, res);
    if (!product) return undefined;
    await product.destroy();
    await removeImage(product.img);
    return res.sendStatus(204);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
