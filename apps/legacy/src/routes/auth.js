const bcrypt = require('bcryptjs');
const router = require('express').Router();
const { Op, fn, col, where } = require('sequelize');

const { env } = require('../config');
const { User } = require('../db');
const { guestOnly } = require('../middlewares/auth');

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signIn(req, user) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);
      req.session.userId = user.id;
      req.session.name = user.name;
      return resolve();
    });
  });
}

const byEmail = (email) => User.findOne({ where: where(fn('lower', col('email')), { [Op.eq]: email }) });

router
  .route('/register')
  .get(guestOnly, (req, res) => res.render('register', { title: 'Регистрация' }))
  .post(guestOnly, async (req, res, next) => {
    try {
      const email = String(req.body.email || '')
        .trim()
        .toLowerCase();
      const name = String(req.body.name || '').trim();
      const password = String(req.body.password || '');
      const fail = (error) => res.status(400).render('register', { title: 'Регистрация', error, email, name });
      if (!EMAIL.test(email) || !name || password.length < 4) return fail('Заполните почту, имя и пароль не короче 4 символов.');
      if (await byEmail(email)) return fail('Эта почта уже зарегистрирована.');
      const user = await User.create({ email, name, password: await bcrypt.hash(password, env.SALT_ROUNDS) });
      await signIn(req, user);
      return res.redirect('/product');
    } catch (err) {
      return next(err);
    }
  });

router
  .route('/login')
  .get(guestOnly, (req, res) => res.render('login', { title: 'Вход' }))
  .post(guestOnly, async (req, res, next) => {
    try {
      const email = String(req.body.email || '')
        .trim()
        .toLowerCase();
      const user = email ? await byEmail(email) : null;
      // The 2022 code read user.password before checking that the user exists.
      if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password))) {
        return res.status(401).render('login', { title: 'Вход', error: 'Неверная почта или пароль.', email });
      }
      await signIn(req, user);
      return res.redirect('/product');
    } catch (err) {
      return next(err);
    }
  });

router.get('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    return res.clearCookie('legacy_auth').redirect('/');
  });
});

module.exports = router;
