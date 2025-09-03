const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const StorySchema = new Schema({
  title: {
    type: String,
    required: true
  },
  passage: {
    type: String,
    required: true
  },
  choices: [
    {
      option: String,
      outcomeStoryId: String
    }
  ]
});

module.exports = Story = mongoose.model('story', StorySchema);