const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

// for image uploads
const multer = require('multer');
const fs = require('fs');

require('dotenv').config();

const port = process.env.PORT || 3000;

app.use(express.json());

// Serve public/ as static, and resolve clean URLs like "/adopt" to "/adopt.html".
// (Without the `extensions` option, express.static only matches exact filenames,
// which is why nav links like href="/adopt" wouldn't have worked before.)
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

// session
app.use(session({
    secret: process.env.SESSION_SECRET || 'a_very_secret_key_that_should_be_long_and_random',
    resave: false,
    saveUninitialized: false, // Don't create session until something is stored
    cookie: {
        maxAge: 1000 * 60 * 60 * 24, // Session lasts 24 hours
        secure: process.env.NODE_ENV === 'production'
    }
}));

// routes
const routes = require('./server/routes.js');
const authRouter = require('./server/auth.js');
const animalReadRouter = require('./server/animalData.js');
const animalEditsRouter = require('./server/animalEdits.js');

app.use('/', routes);
app.use('/admin', authRouter);
app.use('/view', animalReadRouter);
app.use('/animals', animalEditsRouter);

// image uploading
// NOTE: destination folder corrected to match the actual public/animals/ folder
// (previously "public/animal/" - singular - which didn't exist).
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/animals/');
  },
  filename: function (req, file, cb) {
    const originalName = file.originalname;
    const uploadPath = 'public/animals/';

    const name = path.parse(originalName).name;
    const ext = path.extname(originalName);

    let finalName = originalName;
    let counter = 1;

    while (fs.existsSync(path.join(uploadPath, finalName))) {
      finalName = `${name}${counter}${ext}`;
      counter++;
    }

    cb(null, finalName);
  }
});

const upload = multer({ storage: storage });

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.send('No file uploaded!');
  res.send(`File uploaded successfully: ${req.file.filename}`);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});