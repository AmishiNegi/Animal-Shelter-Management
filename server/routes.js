const express = require('express');
const path = require('path');
const router = express.Router();
const { requireAuth } = require('./auth.js');

// admin/ lives outside of public/, so express.static never exposes it -
// these are the only doors into that folder, and every one of them requires login.
const adminDir = path.join(__dirname, '..', 'admin');

const adminPages = {
  '/admin/home': 'admin.html',
  '/admin/add': 'addanimal.html',
  '/admin/edit': 'editanimal.html',
  '/admin/remove': 'removeanimal.html',
  '/admin/recover': 'recoveranimal.html',
};

Object.entries(adminPages).forEach(([route, file]) => {
  router.get(route, requireAuth, (req, res) => {
    res.sendFile(path.join(adminDir, file));
  });
});

module.exports = router;