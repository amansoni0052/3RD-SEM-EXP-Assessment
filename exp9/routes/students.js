const router = require('express').Router();
const { ObjectId, collection } = require('../models/Student');

router.param('id', (req, res, next, id) =>
  ObjectId.isValid(id) ? next() : res.status(400).json({ error: 'Invalid ID' }));

router.post('/', async (req, res) => {
  const r = await collection(req.app.locals.db).insertOne(req.body);
  res.status(201).json({ insertedId: r.insertedId });
});

router.get('/', async (req, res) => {
  res.json(await collection(req.app.locals.db).find().toArray());
});

router.put('/:id', async (req, res) => {
  const r = await collection(req.app.locals.db)
    .updateOne({ _id: new ObjectId(req.params.id) }, { $set: req.body });
  res.status(r.matchedCount ? 200 : 404).json({ updated: r.modifiedCount });
});

router.delete('/:id', async (req, res) => {
  const r = await collection(req.app.locals.db)
    .deleteOne({ _id: new ObjectId(req.params.id) });
  res.status(r.deletedCount ? 200 : 404).json({ deleted: r.deletedCount });
});

module.exports = router;
