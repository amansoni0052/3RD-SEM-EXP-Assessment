const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

function sendPage(res, fileName) {
  fs.readFile(path.join(__dirname, 'views', fileName), 'utf8', (err, html) => {
    if (err) return res.status(500).send('Could not load the page.');
    res.type('html').send(html);
  });
}

app.get('/', (req, res) => sendPage(res, 'index.html'));
app.get('/about', (req, res) => sendPage(res, 'about.html'));
app.get('/contact', (req, res) => sendPage(res, 'contact.html'));
app.use((req, res) => res.status(404).send('Page not found'));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
