const { ObjectId } = require('mongodb');

module.exports = { ObjectId, collection: (db) => db.collection('students') };
