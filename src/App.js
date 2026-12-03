import React, { useState } from 'react';
import TimeScrubber from './components/TimeScrubber';
import ParticipantSidebar from './components/ParticipantSidebar';
import StudioStatsBar from './components/StudioStatsBar';
import ConflictInspector from './components/ConflictInspector';
import { mockEvents } from './data/mockEvents';
import './App.css';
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

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>{event.title}</h1>
        <p>
          {event.eventDate} · Manage bookings and booth assignments
        </p>
      </header>

      <StudioStatsBar
        activeCount={activeCount}
        unassignedCount={unassignedCount}
      />

      <div className="studio-workspace">
        <ParticipantSidebar
          participants={activeBookings}
          selectedParticipantId={selectedParticipantId}
          onParticipantSelect={setSelectedParticipantId}
        />

        <main className="workspace-main">
          <TimeScrubber
            selectedHour={selectedHour}
            startHour={event.startHour}
            endHour={event.endHour}
            onHourChange={setSelectedHour}
          />

          <section className="floorplan-placeholder">
            <div>
              <h2>Floorplan</h2>
              <p>
                The floorplan grid will appear here when FloorGrid and
                ZoneTile are added.
              </p>
            </div>
          </section>

          <section className="selected-time">
            <p>Selected hour: {selectedHour}:00</p>
          </section>

        </main>
      </div>
    </div>
)};
export default App;