import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [story, setStory] = useState(null);
  const [currentStoryId, setCurrentStoryId] = useState("initial_story_id"); // Replace with an actual initial story id

  useEffect(() => {
    fetchStory(currentStoryId);
  }, [currentStoryId]);

  const fetchStory = (id) => {
    axios.get(`/api/stories/${id}`)
      .then(res => {
        setStory(res.data);
      })
      .catch(err => console.error("Error fetching story:", err));
  };

  const handleChoiceClick = (outcomeStoryId) => {
    setCurrentStoryId(outcomeStoryId);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>{story?.title}</h1>
        <p>{story?.passage}</p>
        <div>
          {story?.choices.map(choice => (
            <button key={choice.outcomeStoryId} onClick={() => handleChoiceClick(choice.outcomeStoryId)}>
              {choice.option}
            </button>
          ))}
        </div>
      </header>
    </div>
  );
};

export default App;