const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 3000;

// ---------------------------------------------------------
// VIEW ENGINE - EJS lets us build HTML with embedded JS
// ---------------------------------------------------------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ---------------------------------------------------------
// MIDDLEWARE
// ---------------------------------------------------------
app.use(express.urlencoded({ extended: true })); // parse HTML form submissions
app.use(methodOverride('_method'));               // allow forms to send PUT/DELETE
app.use(express.static(path.join(__dirname, 'public'))); // serve CSS

// Simple logging middleware - prints every request to the terminal.
// Useful for showing HTTP methods + paths live during the video.
app.use((req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

// ---------------------------------------------------------
// ROUTES
// ---------------------------------------------------------
app.get('/', (req, res) => res.redirect('/tasks')); // home -> task list
app.use('/tasks', taskRoutes);

// 404 handler - runs if no route above matched
app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});

app.listen(PORT, () => {
  console.log(`Task Board running at http://localhost:${PORT}`);
});
