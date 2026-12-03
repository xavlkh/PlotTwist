import React, { useState } from 'react';
import { formatHour,isBookingActiveAtHour } from '../utils/conflictChecker';
import '../styles/AssignmentPanel.css';

const TRAIT_LABELS = {
  hasPower: 'Power',
  wideAisle: 'Wide aisle',
  corner: 'Corner',
};

function formatTraits(traits, emptyLabel) {
  const names = (traits || []).map(function (trait) {
    return TRAIT_LABELS[trait] || trait;
  });

  return names.length > 0 ? names.join(', ') : emptyLabel;
}

function AssignmentPanel(props) {
    const [filter, setFilter] = useState('active');

    const visibleBookings = props.bookings.filter(function (booking) {
      if (filter === 'all') {
        return true;
      }

      if (filter === 'unassigned') {
        return booking.zoneId === null;
      }

      return isBookingActiveAtHour(booking, props.selectedHour);
    });

  return (
    <aside className="assignment-panel">
      <div className="assignment-panel__head">
        <div>
          <h2>Assignments</h2>
          <p>Pick a booth for each active participant.</p>
        </div>
        <span className="assignment-panel__count">
          {visibleBookings.length} shown
        </span>
      </div>

      <div className="assignment-panel__filters">
        <button
          type="button"
          className="assignment-panel__filter"
          aria-pressed={filter === 'active'}
          onClick={() => setFilter('active')}
        >
          Active
        </button>

        <button
          type="button"
          className="assignment-panel__filter"
          aria-pressed={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          All
        </button>

        <button
          type="button"
          className="assignment-panel__filter"
          aria-pressed={filter === 'unassigned'}
          onClick={() => setFilter('unassigned')}
        >
          Unassigned
        </button>
      </div>

      {visibleBookings.length === 0 ? (
        <p className="assignment-panel__empty">
          No participants are active at this hour.
        </p>
      ) : (
        <div className="assignment-list">
          {visibleBookings.map(function (booking) {
            const selectedZone = props.zones.find(function (zone) {
              return zone.id === booking.zoneId;
              });
            return (
              <div className="assignment-row" key={booking.id}>
                <div className="assignment-row__info">
                  <span className="assignment-row__name">
                    {booking.title}
                  </span>
                  <span className="assignment-row__meta">
                    {booking.category} · {formatHour(booking.startHour)}-
                    {formatHour(booking.endHour)}
                  </span>
                  <span className="assignment-row__requirements">
                    Needs: {formatTraits(booking.requires, 'No special requirements')}
                  </span>
                </div>

                <select
                  className="assignment-row__select"
                  value={booking.zoneId || ''}
                  onChange={function (event) {
                    props.onAssignBooking(booking.id, event.target.value);
                  }}
                  aria-label={'Booth for ' + booking.title}
                >
                  <option value="">Unassigned</option>
                  {props.zones.map(function (zone) {
                    return (
                      <option value={zone.id} key={zone.id}>
                        {zone.label} · {zone.areaName} ·{' '}
                        {formatTraits(zone.traits, 'No special traits')}
                      </option>
                    );
                  })}
                </select>
                {selectedZone && (
                    <span className="assignment-row__requirements">
                      Selected booth has:{' '}
                      {formatTraits(selectedZone.traits, 'No special traits')}
                    </span>
                  )}
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}

export default AssignmentPanel;
