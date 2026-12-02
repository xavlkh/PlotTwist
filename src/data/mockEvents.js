// Mock data follows the planned CA2 entities: Users -> Events -> Zones -> Bookings.
// The arrays are normalized so foreign-key relationships are easy to test.

export const mockUsers = [
  { id: 'user-001', name: 'Aisha Tan', email: 'aisha.tan@example.com', passwordHash: 'demo-only-not-a-real-password', role: 'organizer', organizationName: 'Student Council', createdAt: '2026-01-10T09:00:00Z' },
  { id: 'user-002', name: 'Robotics Club', email: 'robotics@example.com', passwordHash: 'demo-only-not-a-real-password', role: 'participant', organizationName: 'Westview Secondary School', createdAt: '2026-01-12T09:00:00Z' },
  { id: 'user-003', name: 'Art Club', email: 'art@example.com', passwordHash: 'demo-only-not-a-real-password', role: 'participant', organizationName: 'Westview Secondary School', createdAt: '2026-01-12T09:05:00Z' },
  { id: 'user-004', name: 'Music Club', email: 'music@example.com', passwordHash: 'demo-only-not-a-real-password', role: 'participant', organizationName: 'Westview Secondary School', createdAt: '2026-01-12T09:10:00Z' },
  { id: 'user-005', name: 'Counselling Team', email: 'counselling@example.com', passwordHash: 'demo-only-not-a-real-password', role: 'participant', organizationName: 'Westview Secondary School', createdAt: '2026-01-12T09:15:00Z' },
];

const mockEventRecords = [
  { id: 'event-001', title: 'CCA Fair, Hall A', eventDate: '2026-07-15', startHour: 9, endHour: 21, rows: 3, cols: 4, presetType: 'cca-fair', isPublished: true, createdBy: 'user-001' },
];

export const mockZones = [
  ['B1', 1, 1, 'Entrance', ['hasPower', 'wideAisle', 'corner']], ['B2', 1, 2, 'Entrance', ['hasPower', 'wideAisle']], ['B3', 1, 3, 'Entrance', ['hasPower']], ['B4', 1, 4, 'Entrance', ['hasPower', 'corner']],
  ['B5', 2, 1, 'Center', ['hasPower', 'wideAisle']], ['B6', 2, 2, 'Center', ['hasPower']], ['B7', 2, 3, 'Center', ['wideAisle']], ['B8', 2, 4, 'Center', ['hasPower']],
  ['B9', 3, 1, 'Back Corner', ['corner']], ['B10', 3, 2, 'Back Corner', ['wideAisle']], ['B11', 3, 3, 'Back Corner', ['hasPower']], ['B12', 3, 4, 'Back Corner', ['hasPower', 'wideAisle', 'corner']],
].map(([label, row, col, areaName, traits]) => ({ id: `zone-${label.toLowerCase()}`, eventId: 'event-001', label, row, col, areaName, traits }));

export const mockBookings = [
  { id: 'booking-001', eventId: 'event-001', zoneId: 'zone-b1', userId: 'user-002', title: 'Robotics Club', category: 'CCA', requires: ['hasPower', 'wideAisle'], spreadTag: 'HighQueue', drawLevel: 'Anchor', startHour: 9, endHour: 14, status: 'assigned', notes: 'Live robot demonstration.' },
  { id: 'booking-002', eventId: 'event-001', zoneId: 'zone-b2', userId: 'user-003', title: 'Art Club', category: 'CCA', requires: ['wideAisle'], spreadTag: 'Quiet', drawLevel: 'Standard', startHour: 9, endHour: 14, status: 'assigned', notes: 'Student art display and workshop.' },
  { id: 'booking-003', eventId: 'event-001', zoneId: 'zone-b5', userId: 'user-004', title: 'Music Club', category: 'CCA', requires: ['hasPower'], spreadTag: 'Loud', drawLevel: 'Anchor', startHour: 14, endHour: 18, status: 'assigned', notes: 'Live performances at 14:00 and 16:00.' },
  { id: 'booking-004', eventId: 'event-001', zoneId: 'zone-b6', userId: 'user-005', title: 'Counselling Team', category: 'Support', requires: [], spreadTag: 'Quiet', drawLevel: 'Quiet', startHour: 14, endHour: 18, status: 'assigned', notes: 'Quiet advice and student support booth.' },
  // Intentional hard clash: both bookings occupy B8 from 14:00 to 16:00.
  { id: 'booking-005', eventId: 'event-001', zoneId: 'zone-b8', userId: 'user-002', title: 'Drone Showcase', category: 'CCA', requires: ['hasPower'], spreadTag: 'Loud', drawLevel: 'Anchor', startHour: 14, endHour: 16, status: 'conflict', notes: 'Seeded overlap for conflict-inspector testing.' },
  { id: 'booking-006', eventId: 'event-001', zoneId: 'zone-b8', userId: 'user-003', title: 'Printmaking Demo', category: 'CCA', requires: ['hasPower'], spreadTag: 'Quiet', drawLevel: 'Standard', startHour: 14, endHour: 16, status: 'conflict', notes: 'Seeded overlap for time-scrubber testing.' },
  // Intentional neighbor clash: Loud at B10 is adjacent to Quiet at B11.
  { id: 'booking-007', eventId: 'event-001', zoneId: 'zone-b10', userId: 'user-004', title: 'Band Signup', category: 'CCA', requires: [], spreadTag: 'Loud', drawLevel: 'Standard', startHour: 16, endHour: 19, status: 'assigned', notes: 'Seeded neighbor clash for rule testing.' },
  { id: 'booking-008', eventId: 'event-001', zoneId: 'zone-b11', userId: 'user-005', title: 'Quiet Reading Corner', category: 'Support', requires: [], spreadTag: 'Quiet', drawLevel: 'Quiet', startHour: 16, endHour: 19, status: 'assigned', notes: 'Seeded neighbor clash for rule testing.' },
  { id: 'booking-009', eventId: 'event-001', zoneId: null, userId: 'user-003', title: 'Craft Workshop', category: 'CCA', requires: ['wideAisle'], spreadTag: 'Quiet', drawLevel: 'Standard', startHour: 10, endHour: 13, status: 'pending', notes: 'Waiting for organizer assignment.' },
];

// Convenience aggregate for the current UI; the source-of-truth data remains normalized above.
export const mockEvents = mockEventRecords.map((event) => ({
  ...event,
  zones: mockZones.filter((zone) => zone.eventId === event.id),
  bookings: mockBookings.filter((booking) => booking.eventId === event.id),
}));
