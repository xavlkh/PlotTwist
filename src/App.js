import React, { useState } from 'react';
import FloorplanStudioPage from './pages/FloorplanStudioPage';
import { mockEvents, mockZones, mockBookings } from './data/mockEvents';
import './App.css';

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

  return (
    <FloorplanStudioPage
      event={event}
      zones={eventZones}
      bookings={eventBookings}
      selectedHour={selectedHour}
      onHourChange={setSelectedHour}
      onAssignBooking={handleAssignBooking}
    />
  );
}

export default App;
