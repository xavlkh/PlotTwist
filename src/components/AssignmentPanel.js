import React, { useState } from 'react';
import { formatHour,isBookingActiveAtHour } from '../utils/conflictChecker';
import '../styles/AssignmentPanel.css';
import { getTimingColor } from '../utils/timingColors';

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

function zoneMatchesBooking(booking, zone) {
  return booking.requires.every(function (requirement) {
    return zone.traits.indexOf(requirement) !== -1;
  });
}

function AssignmentPanel(props) {
    const [filter, setFilter] = useState('active');
    const [traitFilter, setTraitFilter] = useState('all');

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

      <label className="assignment-panel__trait-filter">
        <span>Filter booths by trait</span>

        <select
          value={traitFilter}
          onChange={function (event) {
            setTraitFilter(event.target.value);
          }}
        >
          <option value="all">All traits</option>
          <option value="hasPower">Power</option>
          <option value="wideAisle">Wide aisle</option>
          <option value="corner">Corner</option>
          <option value="Anchor">Anchor</option>
        </select>
      </label>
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
              <div
                className={'assignment-row assignment-row--' +getTimingColor(booking.startHour)}key={booking.id}>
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
                    const matchesRequirements = zoneMatchesBooking(
                      booking,
                      zone
                    );

                    const matchesTrait =
                      traitFilter === 'all' ||
                      zone.traits.indexOf(traitFilter) !== -1;

                    if (!matchesTrait && zone.id !== booking.zoneId) {
                      return null;
                    }

                    return (
                      <option
                        value={zone.id}
                        key={zone.id}
                        disabled={!matchesRequirements}
                      >
                        {zone.label} · {zone.areaName} ·{' '}
                        {matchesRequirements
                          ? 'Compatible'
                          : 'Missing requirements'}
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
