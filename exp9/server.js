const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());
app.use('/students', require('./routes/students'));

const client = new MongoClient('mongodb://127.0.0.1:27017');
client.connect()
  .then(() => {
    app.locals.db = client.db('studentAPI');
    app.listen(5000, () => console.log('Server running at http://localhost:5000'));
  })
  .catch((err) => console.error('MongoDB connection failed:', err.message));
