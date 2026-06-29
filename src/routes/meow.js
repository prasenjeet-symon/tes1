async function meowRoutes(fastify, options) {
  fastify.get('/meow', {
    schema: {
      response: {
        200: {
          type: 'object',
          required: ['message'],
          properties: {
            message: { type: 'string' }
          }
        }
      }
    }
  }, async (request, reply) => {
    return { message: 'Meow' };
  });
}

module.exports = meowRoutes;