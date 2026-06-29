const fastify = require('fastify');
const rootRoutes = require('./routes/root');
const birthdayRoutes = require('./routes/birthday');
const christmasRoutes = require('./routes/christmas');
const meowRoutes = require('./routes/meow');

function buildApp(opts = {}) {
  const app = fastify(opts);

  app.register(rootRoutes);
  app.register(birthdayRoutes);
  app.register(christmasRoutes);
  app.register(meowRoutes);

  return app;
}

module.exports = { buildApp };