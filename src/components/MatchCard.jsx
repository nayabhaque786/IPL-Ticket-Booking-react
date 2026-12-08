
import { useState } from "react";

function MatchCard({ team1, team2, date, venue, onBook }) {
  const [booked, setBooked] = useState(false);

  function handleBooking() {
    if (!booked) {
      setBooked(true);
      onBook(`${team1} vs ${team2}`);
    }
  }

  return (
    <div className="match-card">
      <h2>{team1} VS {team2}</h2>

      <p>📅 {date}</p>
      <p>📍 {venue}</p>

      <button onClick={handleBooking} disabled={booked}>
        {booked ? "Selected ✓" : "Select Match"}
      </button>
    </div>
  );
}

export default MatchCard;
