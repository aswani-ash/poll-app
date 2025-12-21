import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/poll";

function App() {
  const [poll, setPoll] = useState(null);
  const [optId, setOptId] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setPoll(data));
  }, []);

  const addVote = async () => {
    if (!optId) return;

    const res = await fetch(`${API_URL}/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: optId })
    });

    const newPoll = await res.json();
    setPoll(newPoll);
    setOptId(null);
  };
  
  if (!poll) return <p>Loading...</p>

  return (
    <div style={{ padding: 20 }}>
      <h1>Poll App</h1>

      <h2>{poll.question}</h2>

      {poll.options.map(option => (
        <label key={option.id} style={{ display: "block" }}>
          <input
            type="radio"
            name="poll"
            checked={optId === option.id}
            onChange={() => setOptId(option.id)}
          />
          {option.text} -- Votes: {option.votes}
        </label>
      ))}
      <button onClick={addVote} disabled={!optId}>Submit</button>
    </div>
  );
}

export default App;

