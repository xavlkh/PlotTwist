import { checkConflicts } from '../utils/conflictChecker';
import { mockZones, mockBookings } from '../data/mockEvents';

const ccaZones = mockZones.filter(function (zone) {
  return zone.eventId === 'event-cca-fair';
});
const ccaBookings = mockBookings.filter(function (booking) {
  return booking.eventId === 'event-cca-fair';
});

test('flags the double-booked zone red at 14:00', () => {
  const result = checkConflicts(ccaZones, ccaBookings, 14);

  expect(result.byZone.B1.level).toBe('red');
  expect(result.byZone.B1.reasons.join(' ')).toMatch(
    /Double-booked 14:00-16:00/
  );
});

test('flags a loud booth next to a quiet booth amber', () => {
  const result = checkConflicts(ccaZones, ccaBookings, 14);

  expect(result.byZone.B6.level).toBe('amber');
  expect(result.byZone.B7.level).toBe('amber');
  expect(result.byZone.B6.reasons.join(' ')).toMatch(/Loud next to Quiet/);
});

test('flags a booking that is missing required traits red', () => {
  const result = checkConflicts(ccaZones, ccaBookings, 14);

  expect(result.byZone.B9.level).toBe('red');
  expect(result.byZone.B9.reasons.join(' ')).toMatch(/hasPower/);
});

test('reports the back corner as a dead zone at 14:00', () => {
  const result = checkConflicts(ccaZones, ccaBookings, 14);

  expect(result.deadZones).toContain('Back Corner');
});

test('clears the double booking after the overlap ends', () => {
  const result = checkConflicts(ccaZones, ccaBookings, 17);

  expect(result.byZone.B1.level).toBe('none');
});
