const app = require('./app');
const { env } = require('./config');
const { sequelize } = require('./db');

if (!env.DATABASE_URL) console.warn('DATABASE_URL is not set: only /health works');

// Own session table. connect-pg-simple's auto-create reuses the API table's constraint names, so it is made here.
const SESSION_TABLE = `
  CREATE TABLE IF NOT EXISTS legacy_session (sid varchar PRIMARY KEY, sess json NOT NULL, expire timestamp(6) NOT NULL);
  CREATE INDEX IF NOT EXISTS legacy_session_expire ON legacy_session (expire);`;

const ready = env.DATABASE_URL ? sequelize.query(SESSION_TABLE) : Promise.resolve();

ready.then(() => {
  const server = app.listen(env.PORT, () => console.log(`Fridge 2022 on http://localhost:${env.PORT}`));
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close(() => sequelize.close().finally(() => process.exit(0))));
  }
});
