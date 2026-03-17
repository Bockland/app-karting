---
name: express-mongodb-backend
description: Scaffold and develop Node.js backend projects using Express, MongoDB with Mongoose, and Bcrypt. Use when creating a new backend API, adding routes, controllers, models, services, or utility modules to an Express application.
---

# Express + MongoDB Backend Project

## Project Setup

When creating a new backend project:

```bash
mkdir <project-name> && cd <project-name>
yarn init -y
yarn add express mongoose bcryptjs jsonwebtoken dotenv cors helmet
yarn add -D nodemon
```

Add scripts to `package.json`:

```json
{
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  }
}
```

### Environment Configuration

Create one `.env` file per environment in the project root:

```
.env.development
.env.staging
.env.production
```

Required variables:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/mydb
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

Add `.env*` (except `.env.example`) to `.gitignore`. Create a `.env.example` with all required keys (no values).

## Directory Structure

```
src/
├── routes/
│   ├── index.js
│   ├── auth.routes.js
│   └── user.routes.js
├── controllers/
│   ├── auth.controller.js
│   └── user.controller.js
├── models/
│   └── User.js
├── services/
│   ├── auth.service.js
│   └── user.service.js
├── middlewares/
│   ├── auth.middleware.js
│   └── error.middleware.js
├── utils/
│   └── response.js
├── config/
│   └── db.js
└── index.js
```

## Patterns

### Entry Point

```js
require('dotenv').config({ path: `.env.${process.env.NODE_ENV || 'development'}` });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { connectDB } = require('./config/db');
const routes = require('./routes');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api', routes);
app.use(errorHandler);

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
```

### Database Connection

```js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { connectDB };
```

### Routes

The route index aggregates all route files:

```js
// routes/index.js
const router = require('express').Router();
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);

module.exports = router;
```

Individual route files define endpoints and connect them to controllers:

```js
// routes/user.routes.js
const router = require('express').Router();
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/', authenticate, userController.getAll);
router.get('/:id', authenticate, userController.getById);
router.put('/:id', authenticate, userController.update);
router.delete('/:id', authenticate, userController.remove);

module.exports = router;
```

### Controllers

Controllers handle request/response. They delegate business logic to services. One controller per entity.

```js
const userService = require('../services/user.service');
const { success, error } = require('../utils/response');

const getAll = async (req, res, next) => {
  try {
    const users = await userService.findAll();
    return success(res, users);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const user = await userService.findById(req.params.id);
    if (!user) return error(res, 'User not found', 404);
    return success(res, user);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    return success(res, user);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await userService.remove(req.params.id);
    return success(res, null, 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, update, remove };
```

### Models

Mongoose models define the data schema. One model per entity. Use PascalCase for model files.

```js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

### Services

Services contain business logic. They interact with models and never touch `req`/`res`.

```js
const User = require('../models/User');

const findAll = () => User.find();
const findById = (id) => User.findById(id);
const findByEmail = (email) => User.findOne({ email }).select('+password');
const create = (data) => User.create(data);
const update = (id, data) => User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
const remove = (id) => User.findByIdAndDelete(id);

module.exports = { findAll, findById, findByEmail, create, update, remove };
```

### Auth Service

```js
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
    throw new Error('Invalid credentials');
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
```

### Middlewares

**Auth middleware** — Validates JWT:

```js
const jwt = require('jsonwebtoken');
const { error } = require('../utils/response');

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return error(res, 'Authentication required', 401);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return error(res, 'Invalid or expired token', 401);
  }
};

module.exports = { authenticate };
```

**Error middleware** — Centralized error handling:

```js
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(', ') });
  }

  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'Duplicate entry' });
  }

  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};

module.exports = { errorHandler };
```

### Utils

**Response helper** — Standardizes API responses:

```js
const success = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({ success: true, data });
};

const error = (res, message, statusCode = 400) => {
  return res.status(statusCode).json({ success: false, message });
};

module.exports = { success, error };
```

## Conventions

- Use CommonJS (`require`/`module.exports`).
- Name files in camelCase: `user.controller.js`, `auth.routes.js`.
- Model files use PascalCase: `User.js`.
- Controllers never contain business logic — delegate to services.
- Services never access `req` or `res` — they receive and return plain data.
- All async controller functions must use `try/catch` with `next(err)`.
- Passwords are always hashed with bcrypt in the model pre-save hook.
- JWT tokens are issued and verified in the auth service and middleware only.
- API responses always follow the format: `{ success: boolean, data?: any, message?: string }`.
