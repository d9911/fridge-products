const router = require('express').Router();

// Start page; signed-in users go straight to the fridge.
router.get('/', (req, res) => (req.session.userId ? res.redirect('/product') : res.render('index', { title: 'Fridge 2022', tip: 'Вы не авторизованы' })));

module.exports = router;
