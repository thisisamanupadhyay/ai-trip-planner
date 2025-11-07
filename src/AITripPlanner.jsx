import React, { useState } from "react";
import "./App.css";

const interestsList = ["history", "nature", "food", "adventure", "nightlife", "shopping", "art"];
const moodsList = ["Relaxed", "Adventurous", "Romantic", "Cultural", "Spiritual"];

const AITripPlanner = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("Standard");
  const [people, setPeople] = useState("");
  const [interests, setInterests] = useState([]);
  const [moods, setMoods] = useState([]);
  const [itinerary, setItinerary] = useState("");

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) setList(list.filter((i) => i !== item));
    else setList([...list, item]);
  };

  const generateItinerary = () => {
    setItinerary(`
Trip from ${from} to ${to}

Dates: ${startDate} to ${endDate}
Budget: ${budget}
People: ${people}
Interests: ${interests.join(", ")}
Moods: ${moods.join(", ")}

Suggested Itinerary:
- Day 1: Explore major landmarks of ${to}
- Day 2: Try local food and cultural places
- Day 3: Enjoy nightlife or spiritual visit
- Day 4: Relax and shop before returning
    `);
  };

  return (
    <div className="planner-container">
      <h1 className="title">🌍 AI Trip Planner</h1>

      <div className="input-grid">
        <input type="text" placeholder="From" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input type="text" placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} />
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        <select value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option>Budget</option>
          <option>Standard</option>
          <option>Luxury</option>
          <option>Backpacker</option>
        </select>
        <input type="number" placeholder="No. of People" value={people} onChange={(e) => setPeople(e.target.value)} />
      </div>

      <div className="section">
        <h3>Select Interests:</h3>
        <div className="tags">
          {interestsList.map((item) => (
            <button
              key={item}
              className={interests.includes(item) ? "active" : ""}
              onClick={() => toggleSelection(item, interests, setInterests)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>Select Moods:</h3>
        <div className="tags">
          {moodsList.map((item) => (
            <button
              key={item}
              className={moods.includes(item) ? "active" : ""}
              onClick={() => toggleSelection(item, moods, setMoods)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <button className="generate-btn" onClick={generateItinerary}>
        Generate Itinerary
      </button>

      {itinerary && (
        <div className="result">
          <h2>Trip from {from} to {to}</h2>
          <pre>{itinerary}</pre>
        </div>
      )}
    </div>
  );
};

export default AITripPlanner;
