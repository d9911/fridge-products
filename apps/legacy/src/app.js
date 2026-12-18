const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');

const connectPg = require('connect-pg-simple');
const express = require('express');
const session = require('express-session');
const hbs = require('hbs');
const morgan = require('morgan');

const { env, SESSION_MAX_AGE_MS, UPLOADS_URL } = require('./config');
const { helpers } = require('./helpers');
const { exposeUser } = require('./middlewares/auth');
const { uploadDir } = require('./middlewares/upload');
const authRouter = require('./routes/auth');
const categoryRouter = require('./routes/category');
const indexRouter = require('./routes/index');
const productRouter = require('./routes/product');

const ROOT = path.join(__dirname, '..');
const PgStore = connectPg(session);

// Synchronously: hbs.registerPartials reads the folder async and the first request can miss a partial.
const PARTIALS = path.join(ROOT, 'views', 'partials');
readdirSync(PARTIALS)
  .filter((f) => f.endsWith('.hbs'))
  .forEach((f) => hbs.registerPartial(path.basename(f, '.hbs'), readFileSync(path.join(PARTIALS, f), 'utf8')));
Object.entries(helpers).forEach(([name, fn]) => hbs.registerHelper(name, fn));

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.set('views', path.join(ROOT, 'views'));
app.set('view engine', 'hbs');

if (env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use(express.static(path.join(ROOT, 'public'), { maxAge: '1h' }));
app.use(UPLOADS_URL, express.static(uploadDir, { maxAge: '7d' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.json({ limit: '10kb' }));
app.use(
  session({
    name: 'legacy_auth',
    secret: env.SESSION_SECRET,
    // Own table, so the two apps never share a session.
    store: env.DATABASE_URL ? new PgStore({ conString: env.DATABASE_URL, tableName: 'legacy_session' }) : undefined,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: env.COOKIE_SECURE, maxAge: SESSION_MAX_AGE_MS },
  }),
);
app.use(exposeUser);

app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/product', productRouter);
app.use('/category', categoryRouter);

app.use((req, res) => res.status(404).render('error', { title: '404', code: 404, message: 'Такой полки нет' }));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
  console.error(err);
  if (req.accepts(['html', 'json']) === 'json') return res.status(500).json({ error: 'Ошибка сервера' });
  return res.status(500).render('error', { title: '500', code: 500, message: 'Что-то пошло не так' });
});

module.exports = app;
