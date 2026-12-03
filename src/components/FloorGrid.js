import React from 'react';
import ZoneTile from './ZoneTile';
import { isBookingActiveAtHour } from '../utils/conflictChecker';
import '../styles/FloorGrid.css';

function FloorGrid(props) {
  const sortedZones = props.zones.slice().sort(function (zoneA, zoneB) {
    if (zoneA.row === zoneB.row) {
      return zoneA.col - zoneB.col;
    }
    return zoneA.row - zoneB.row;
  });

  return (
    <div
      className="floor-grid"
      style={{
        gridTemplateColumns:
          'repeat(' + (props.cols || 4) + ', minmax(0, 1fr))',
      }}
    >
      {sortedZones.map(function (zone) {
        const activeBookings = props.bookings.filter(function (booking) {
          return (
            booking.zoneId === zone.id &&
            isBookingActiveAtHour(booking, props.selectedHour)
          );
        });

        const conflict = props.conflictsByZone[zone.id] || {
          level: 'none',
          reasons: [],
        };

        return (
          <ZoneTile
            key={zone.id}
            zone={zone}
            activeBookings={activeBookings}
            conflict={conflict}
          />
        );
      })}
    </div>
  );
}

export default FloorGrid;
