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
  const [bookings, setBookings] = useState(event.bookings);

  const activeBookings = bookings.filter(function (booking) {
  return (
    booking.startHour <= selectedHour &&
    booking.endHour > selectedHour
  );
});

  function handleAssign(bookingId, zoneId) {
    const updatedBookings = bookings.map(function (booking) {
      if (booking.id === bookingId) {
        return {
          ...booking,
          zoneId: zoneId || null,
          status: zoneId ? 'assigned' : 'pending',
        };
      }

      return booking;
    });

    setBookings(updatedBookings);
  }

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
        conflictCount={0}
        activeCount={activeCount}
        unassignedCount={unassignedCount}
      />

      <div className="studio-workspace">
        <ParticipantSidebar
          bookings={bookings}
          zones={event.zones}
          onAssign={handleAssign}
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


        </main>
      </div>
    </div>
)};
export default App;