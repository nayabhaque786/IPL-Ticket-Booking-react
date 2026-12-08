
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";

import "./App.css";

function App() {
  const [selectedMatches, setSelectedMatches] = useState([]);

  const matches = [
    {
      id: 1,
      team1: "RCB",
      team2: "CSK",
      date: "Sample Match 1",
      venue: "Bengaluru"
    },
    {
      id: 2,
      team1: "MI",
      team2: "KKR",
      date: "Sample Match 2",
      venue: "Mumbai"
    },
    {
      id: 3,
      team1: "SRH",
      team2: "RR",
      date: "Sample Match 3",
      venue: "Hyderabad"
    }
  ];

  function handleBook(match) {
    setSelectedMatches((previous) => [...previous, match]);
  }

  return (
    <div>
      <Navbar />

      <Hero />

      <section className="matches" id="matches">
        <h1>Explore Cricket Matches</h1>

        <div className="match-container">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              team1={match.team1}
              team2={match.team2}
              date={match.date}
              venue={match.venue}
              onBook={handleBook}
            />
          ))}
        </div>

        <h3>
          Selected Matches: {selectedMatches.length}
        </h3>

        {selectedMatches.map((match, index) => (
          <p key={index}>{match}</p>
        ))}
      </section>

      <footer id="about">
        <p>© 2026 Cricket Zone | React JS Demonstration</p>
      </footer>
    </div>
  );
}

export default App;
