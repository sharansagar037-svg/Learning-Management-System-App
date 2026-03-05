const { ok } = require('../../utils/apiResponse');
const service = require('./user.service');

async function listUsers(_req, res, next) {
  try {
    const users = await service.listUsers();
    return ok(res, users, 'Users list');
  } catch (err) {
    return next(err);
  }
}

module.exports = { listUsers };
