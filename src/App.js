import React, { useState } from 'react';
import FloorplanStudioPage from './pages/FloorplanStudioPage';
import TimeScrubber from './components/TimeScrubber';
import ParticipantSidebar from './components/ParticipantSidebar';
import StudioStatsBar from './components/StudioStatsBar';
import ConflictInspector from './components/ConflictInspector';
import { mockEvents, mockZones, mockBookings } from './data/mockEvents';
import { findConflicts } from './utils/conflictChecker';

function App() {
  const event = mockEvents[0];
  const [bookings, setBookings] = useState(mockBookings);
  const [selectedHour, setSelectedHour] = useState(event.startHour);

  const eventZones = mockZones.filter(function (zone) {
    return zone.eventId === event.id;
  });
  const eventBookings = bookings.filter(function (booking) {
    return booking.eventId === event.id;
  });

  function handleAssignBooking(bookingId, zoneId) {
    setBookings(function (currentBookings) {
      return currentBookings.map(function (booking) {
        if (booking.id !== bookingId) {
          return booking;
        }

        return {
          ...booking,
          zoneId: zoneId === '' ? null : zoneId,
          status: zoneId === '' ? 'pending' : 'assigned',
        };
      });
    });
  }
  const [selectedParticipantId, setSelectedParticipantId] = useState(null);

  const activeBookings = event.bookings.filter(function (booking) {
    return (
      booking.startHour <= selectedHour &&
      booking.endHour > selectedHour
    );
  });

  const conflicts = findConflicts(
    event.bookings,
    event.zones,
    selectedHour
  );

  const activeCount = activeBookings.length;

  const unassignedCount = activeBookings.filter(function (booking) {
    return booking.zoneId === null;
  }).length;

  const conflictCount = conflicts.length;

  return (
    <FloorplanStudioPage
      event={event}
      zones={eventZones}
      bookings={eventBookings}
      selectedHour={selectedHour}
      onHourChange={setSelectedHour}
      onAssignBooking={handleAssignBooking}
    />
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

      <p>
        Selected hour: {selectedHour}:00
      </p>

      <ConflictInspector conflicts={conflicts} />

      <ParticipantSidebar
        participants={activeBookings}
        selectedParticipantId={selectedParticipantId}
        onParticipantSelect={setSelectedParticipantId}
      />
    </div>
  );
}

export default App;
