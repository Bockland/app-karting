---
name: react-vite-frontend
description: Scaffold and develop React frontend projects using Vite, Yarn, Redux, Material UI, and React Router. Use when creating a new frontend project, adding pages, components, hooks, layouts, store slices, routes, or utility modules to a React application.
---

# React + Vite Frontend Project

## Project Setup

When creating a new frontend project:

```bash
yarn create vite <project-name> --template react
cd <project-name>
yarn add @mui/material @mui/icons-material @emotion/react @emotion/styled
yarn add @reduxjs/toolkit react-redux
yarn add react-router-dom
yarn add axios
```

### Environment Configuration

Create one `.env` file per environment in the project root:

```
.env.development
.env.staging
.env.production
```

All variables must be prefixed with `VITE_`:

```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=MyApp
```

Add `.env*` (except `.env.example`) to `.gitignore`. Create a `.env.example` with all required keys (no values).

## Directory Structure

```
src/
├── pages/
│   └── Home/
│       └── HomePage.jsx
├── hooks/
│   └── useAuth.js
├── layouts/
│   └── MainLayout/
│       ├── MainLayout.jsx
│       └── MainLayout.styles.js
├── components/
│   └── Button/
│       ├── Button.jsx
│       └── Button.styles.js
├── backend/
│   ├── ApiClient.js
│   ├── DbConnection.js
│   └── ErrorHandler.js
├── store/
│   ├── store.js
│   └── auth/
│       └── authSlice.js
├── utils/
│   └── formatDate.js
├── routes/
│   └── AppRoutes.jsx
├── images/
│   └── ImageService.js
├── App.jsx
└── main.jsx
```

## Patterns

### Pages

Pages compose layouts and page-specific components. One file per page inside its own directory.

```jsx
import { MainLayout } from '../../layouts/MainLayout/MainLayout';
import { UserList } from '../../components/UserList/UserList';

const UsersPage = () => {
  return (
    <MainLayout>
      <UserList />
    </MainLayout>
  );
};

export default UsersPage;
```

### Hooks

One custom hook per file. Each hook encapsulates a single responsibility.

```jsx
import { useState, useEffect } from 'react';
import { ApiClient } from '../backend/ApiClient';

const api = new ApiClient();

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/users')
      .then(setUsers)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { users, loading, error };
};
```

### Layouts

Layouts define the visual frame for pages (header, sidebar, footer, etc).

```jsx
import { Box } from '@mui/material';
import { layoutStyles } from './MainLayout.styles';

export const MainLayout = ({ children }) => {
  return (
    <Box sx={layoutStyles.root}>
      <Box sx={layoutStyles.header}>Header</Box>
      <Box sx={layoutStyles.content}>{children}</Box>
      <Box sx={layoutStyles.footer}>Footer</Box>
    </Box>
  );
};
```

Style files export MUI `sx` objects:

```js
export const layoutStyles = {
  root: { display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  header: { p: 2, bgcolor: 'primary.main', color: 'white' },
  content: { flex: 1, p: 3 },
  footer: { p: 2, bgcolor: 'grey.200' },
};
```

### Components

Each component has its own directory with a `.jsx` file and a `.styles.js` file. Components must be reusable.

```jsx
import { Button as MuiButton } from '@mui/material';
import { buttonStyles } from './Button.styles';

export const Button = ({ children, variant = 'contained', ...props }) => {
  return (
    <MuiButton sx={buttonStyles.root} variant={variant} {...props}>
      {children}
    </MuiButton>
  );
};
```

### Backend Classes

Three classes under `src/backend/`:

**ApiClient.js** — Handles all HTTP requests via axios:

```jsx
import axios from 'axios';
import { ErrorHandler } from './ErrorHandler';

export class ApiClient {
  constructor(baseURL = import.meta.env.VITE_API_URL) {
    this.client = axios.create({ baseURL });
    this.client.interceptors.response.use(
      (res) => res.data,
      (err) => { throw ErrorHandler.handle(err); }
    );
  }

  setToken(token) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  get(url, config) { return this.client.get(url, config); }
  post(url, data, config) { return this.client.post(url, data, config); }
  put(url, data, config) { return this.client.put(url, data, config); }
  delete(url, config) { return this.client.delete(url, config); }
}
```

**ErrorHandler.js** — Normalizes errors:

```jsx
export class ErrorHandler {
  static handle(error) {
    if (error.response) {
      return { status: error.response.status, message: error.response.data?.message || 'Server error' };
    }
    if (error.request) {
      return { status: 0, message: 'No response from server' };
    }
    return { status: -1, message: error.message };
  }
}
```

**DbConnection.js** — Abstraction for any external data connection (optional, for IndexedDB or similar):

```jsx
export class DbConnection {
  constructor(dbName, version = 1) {
    this.dbName = dbName;
    this.version = version;
  }

  async open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
}
```

### Store (Redux Toolkit)

**store.js** — Configures the Redux store:

```jsx
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
```

One slice per directory. Each slice manages its own state, reducers, and async thunks:

```jsx
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ApiClient } from '../../backend/ApiClient';

const api = new ApiClient();

export const login = createAsyncThunk('auth/login', async (credentials) => {
  return api.post('/auth/login', credentials);
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, token: null, loading: false, error: null },
  reducers: {
    logout: (state) => { state.user = null; state.token = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
```

### Routes

Single file defining all application routes using React Router:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/Home/HomePage';

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
```

### Images

`ImageService.js` — Handles image fetching from external systems:

```jsx
export class ImageService {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  getUrl(path) {
    return `${this.baseURL}/${path}`;
  }

  async fetch(path) {
    const response = await fetch(this.getUrl(path));
    if (!response.ok) throw new Error(`Image fetch failed: ${response.status}`);
    return response.blob();
  }
}
```

### App Entry Point

```jsx
// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { store } from './store/store';
import AppRoutes from './routes/AppRoutes';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={{}}>
        <CssBaseline />
        <AppRoutes />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
```

## Conventions

- Use functional components with hooks exclusively.
- Use MUI `sx` prop for styling; export style objects from `.styles.js` files.
- Use absolute imports via Vite alias `@/` → `src/`.
- Name files in PascalCase for components/pages/layouts, camelCase for hooks/utils.
- Every component directory must contain: `ComponentName.jsx` and `ComponentName.styles.js`.
- Use `export default` for pages and routes; named exports for everything else.
