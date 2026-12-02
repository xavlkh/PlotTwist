import React, { useState } from 'react';
import TimeScrubber from './components/TimeScrubber';
import ParticipantSidebar from './components/ParticipantSidebar';
import { mockEvents } from './data/mockEvents';
import StudioStatsBar from './components/StudioStatsBar';

function App() {
  const event = mockEvents[0];

  const [selectedHour, setSelectedHour] = useState(event.startHour);
  const [selectedParticipantId, setSelectedParticipantId] = useState(null);

  const activeBookings = event.bookings.filter(function (booking) {
  return (
    booking.startHour <= selectedHour &&
    booking.endHour > selectedHour
    );
  });

  const activeCount = activeBookings.length;

  const unassignedCount = activeBookings.filter(function (booking) {
    return booking.zoneId === null;
  }).length;

  const conflictCount = activeBookings.filter(function (booking) {
    return booking.status === 'conflict';
  }).length;

  return (
    <div>
      <StudioStatsBar
        activeCount={activeCount}
        unassignedCount={unassignedCount}
        conflictCount={conflictCount}
      />
      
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
