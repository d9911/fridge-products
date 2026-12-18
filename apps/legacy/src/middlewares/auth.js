const { ADMIN_USER_ID } = require('../config');

/** Puts the signed-in user into every template. */
const exposeUser = (req, res, next) => {
  res.locals.userId = req.session.userId;
  res.locals.userName = req.session.name;
  res.locals.isAdmin = req.session.userId === ADMIN_USER_ID;
  next();
};

/** Pages for guests only (sign-in, sign-up). */
const guestOnly = (req, res, next) => (req.session.userId ? res.redirect('/product') : next());

/** The fridge is closed to anonymous users (TZ R5). JSON callers get 401, pages a redirect. */
const requireAuth = (req, res, next) => {
  if (req.session.userId) return next();
  return req.accepts(['html', 'json']) === 'json' ? res.status(401).json({ error: 'Sign in first' }) : res.redirect('/login');
};

const canManage = (req, product) => product.user_id === req.session.userId || req.session.userId === ADMIN_USER_ID;

module.exports = { exposeUser, guestOnly, requireAuth, canManage };
