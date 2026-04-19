```javascript
require('dotenv').config();
const express = require('express');
const path = require('path');
const { google } = require('googleapis');
const auth = require('./auth');
const docsRoutes = require('./routes/docs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'html');
app.engine('html', require('ejs').renderFile);

// Google Docs API setup
const docs = google.docs({ version: 'v1', auth });

// Routes
app.use('/docs', docsRoutes);

// Home route
app.get('/', (req, res) => {
  res.render('index', { title: 'Google Docs API Integration' });
});

// Error handling
app.use((req, res, next) => {
  const err = new Error('Not Found');
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.render('error', {
    message: err.message,
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```