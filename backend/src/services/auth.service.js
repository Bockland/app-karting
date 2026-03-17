const jwt = require('jsonwebtoken');
const userService = require('./user.service');

const register = async (data) => {
  const user = await userService.create(data);
  const token = generateToken(user._id);
  return { user, token };
};

const login = async (email, password) => {
  const user = await userService.findByEmail(email);
  if (!user || !(await user.comparePassword(password))) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
  }
  const token = generateToken(user._id);
  return { user, token };
};

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

module.exports = { register, login };
