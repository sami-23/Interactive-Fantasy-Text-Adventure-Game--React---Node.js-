const express = require('express');
const router = express.Router();
const Story = require('../models/Story');

// @route GET api/stories
// @desc Get All Stories
router.get('/', (req, res) => {
  Story.find()
    .then(stories => res.json(stories))
    .catch(err => res.status(404).json({ nostoriesfound: 'No stories found' }));
});

// @route GET api/stories/:id
// @desc Get Single Story
router.get('/:id', (req, res) => {
  Story.findById(req.params.id)
    .then(story => res.json(story))
    .catch(err => res.status(404).json({ nostoryfound: 'No story found with that ID' }));
});

module.exports = router;