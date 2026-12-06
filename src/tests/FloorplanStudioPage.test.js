import { render, screen } from '@testing-library/react';
import FloorplanStudioPage from '../pages/FloorplanStudioPage';
import { mockEvents, mockZones, mockBookings } from '../data/mockEvents';

const event = mockEvents[0];
const eventZones = mockZones.filter(function (zone) {
  return zone.eventId === event.id;
});
const eventBookings = mockBookings.filter(function (booking) {
  return booking.eventId === event.id;
});

test('shows the seeded conflicts and active assignments at 14:00', () => {
  render(
    <FloorplanStudioPage
      event={event}
      zones={eventZones}
      bookings={eventBookings}
      selectedHour={14}
      onHourChange={function () {}}
      onAssignBooking={function () {}}
    />
  );

  expect(screen.getByText('Double-booked 14:00-16:00')).toBeInTheDocument();
  expect(screen.getAllByText('Loud next to Quiet')).toHaveLength(2);
  expect(
    screen.getByText(
      'Missing required trait for Makerspace Demo: hasPower, wideAisle'
    )
  ).toBeInTheDocument();
  expect(screen.getByText(/Back Corner has no Anchor draw/)).toBeInTheDocument();
  expect(screen.getAllByRole('combobox')).toHaveLength(6);
});
