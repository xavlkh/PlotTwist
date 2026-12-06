import React, { useState } from 'react';
import FloorplanStudioPage from './pages/FloorplanStudioPage';
import { mockEvents, mockZones, mockBookings } from './data/mockEvents';
import './styles/App.css';
import Navbar from './components/Navbar';
import ScheduleLookupPage from './pages/ScheduleLookupPage';
import SpaceRequestForm from './components/SpaceRequestForm';

function App() {
  const [activeEventId, setActiveEventId] = useState(mockEvents[0].id);
  const [bookings, setBookings] = useState(mockBookings);
  const [selectedHour, setSelectedHour] = useState(mockEvents[0].startHour);
  const [currentView, setCurrentView] = useState('floorplan');

  const event = mockEvents.find(function (item) {
    return item.id === activeEventId;
  });

  const eventZones = mockZones.filter(function (zone) {
    return zone.eventId === event.id;
  });
  const eventBookings = bookings.filter(function (booking) {
    return booking.eventId === event.id;
  });

  function handleAddBooking(newBooking) {
    setBookings(function (currentBookings) {
      return [...currentBookings, newBooking];
    });
  }

  function handleNavigateToStudio() {
    setCurrentView('floorplan');
  }

  function handleSelectEvent(eventId) {
    const nextEvent = mockEvents.find(function (item) {
      return item.id === eventId;
    });

    setActiveEventId(eventId);
    setSelectedHour(nextEvent.startHour);
  }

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
    <>
      <Navbar
        events={mockEvents}
        activeEventId={event.id}
        activeView={currentView}
        onSelectEvent={handleSelectEvent}
        onNavigate={setCurrentView}
      />

      {currentView === 'floorplan' && (
        <FloorplanStudioPage
          key={event.id}
          event={event}
          zones={eventZones}
          bookings={eventBookings}
          selectedHour={selectedHour}
          onHourChange={setSelectedHour}
          onAssignBooking={handleAssignBooking}
        />
      )}

      {currentView === 'schedule' && (
        <ScheduleLookupPage
          event={event}
          bookings={eventBookings}
          zones={eventZones}
          onJumpToMap={function (hour) {
            setSelectedHour(hour);
            setCurrentView('floorplan');
          }}
          onDeleteBooking={function (bookingId) {
            setBookings(function (currentBookings) {
              return currentBookings.filter(function (booking) {
                return booking.id !== bookingId;
              });
            });
          }}
        />
      )}

      {currentView === 'space' && (
        <SpaceRequestForm
          key={event.id}
          activeEvent={event}
          existingBookings={eventBookings}
          onAddBooking={handleAddBooking}
          onNavigateToStudio={handleNavigateToStudio}
        />
      )}
    </>
  );
}

export default App;
