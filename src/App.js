import React, { useState } from 'react';
import TimeScrubber from './components/TimeScrubber';
import ParticipantSidebar from './components/ParticipantSidebar';
import { mockEvents } from './data/mockEvents';

function App() {
  const event = mockEvents[0];

  const [selectedHour, setSelectedHour] = useState(event.startHour);
  const [selectedParticipantId, setSelectedParticipantId] = useState(null);

  return (
    <div>
      <TimeScrubber
        selectedHour={selectedHour}
        startHour={event.startHour}
        endHour={event.endHour}
        onHourChange={setSelectedHour}
      />

      <p>Selected hour: {selectedHour}</p>

      <ParticipantSidebar
        participants={event.bookings}
        selectedParticipantId={selectedParticipantId}
        onParticipantSelect={setSelectedParticipantId}
      />
    </div>
  );
}

export default App;
