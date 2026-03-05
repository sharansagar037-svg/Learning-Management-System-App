const bcrypt = require('bcryptjs');
const prisma = require('../../utils/prisma');
const { signAccessToken } = require('../../utils/jwt');
const { bcryptRounds } = require('../../config/env');

async function signup(data) {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    const err = new Error('Email already registered');
    err.statusCode = 409;
    err.code = 'EMAIL_EXISTS';
    throw err;
  }

  const hash = await bcrypt.hash(data.password, bcryptRounds);
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hash,
      role: data.role || 'student'
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });

  const token = signAccessToken({ id: user.id, role: user.role, email: user.email });
  return { user, token };
}

async function login(data) {
  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    err.code = 'INVALID_CREDENTIALS';
    throw err;
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    err.code = 'INVALID_CREDENTIALS';
    throw err;
  }

  const token = signAccessToken({ id: user.id, role: user.role, email: user.email });
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    },
    token
  };
}

async function me(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true }
  });

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    err.code = 'USER_NOT_FOUND';
    throw err;
  }

  return user;
}

module.exports = { signup, login, me };
