/**
 * CA2 entity fields for PlotTwist.
 *
 * This is a plain reference list. The README.md table has the full data types
 * and relationships. CA1 mock records use these same field names.
 */

export const mockEntities = {
  Users: [
    'id',
    'name',
    'email',
    'passwordHash',
    'role',
    'organizationName',
    'createdAt',
  ],
  Events: [
    'id',
    'title',
    'eventDate',
    'startHour',
    'endHour',
    'rows',
    'cols',
    'presetType',
    'isPublished',
    'createdBy',
  ],
  Zones: ['id', 'eventId', 'label', 'row', 'col', 'areaName', 'traits'],
  Bookings: [
    'id',
    'eventId',
    'zoneId',
    'userId',
    'title',
    'category',
    'requires',
    'spreadTag',
    'drawLevel',
    'startHour',
    'endHour',
    'status',
    'notes',
  ],
};
