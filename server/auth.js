const express = require('express');
const router = express.Router();
const { validateAdminLogin } = require('./dataOperations.js');

// POST /admin/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const user = await validateAdminLogin(username, password);

    if (!user) {
      return res.status(401).json({ message: 'Incorrect credentials' });
    }

    req.session.user = { id: user.id, username: user.username };
    return res.status(200).json({ message: 'Logged in' });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Database error' });
  }
});

// POST /admin/logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ message: 'Error logging out' });
    }
    res.clearCookie('connect.sid');
    return res.status(200).json({ message: 'Logged out' });
  });
});

// Middleware: protects both admin API routes and admin page routes.
// - API/fetch requests (Accept: application/json) get a 401 the client JS can handle.
// - Plain browser navigation gets redirected to the login page.
function requireAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }

  const wantsJson = req.headers.accept && req.headers.accept.includes('application/json');
  if (wantsJson) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  return res.redirect('/login');
}

router.requireAuth = requireAuth;
module.exports = router;