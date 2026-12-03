import React from 'react';
import { formatHour } from '../utils/conflictChecker';
import '../styles/AssignmentPanel.css';

function AssignmentPanel(props) {
  return (
    <aside className="assignment-panel">
      <div className="assignment-panel__head">
        <div>
          <h2>Assignments</h2>
          <p>Pick a booth for each active participant.</p>
        </div>
        <span className="assignment-panel__count">
          {props.bookings.length} active participant
          {props.bookings.length === 1 ? '' : 's'}
        </span>
      </div>

      {props.bookings.length === 0 ? (
        <p className="assignment-panel__empty">
          No participants are active at this hour.
        </p>
      ) : (
        <div className="assignment-list">
          {props.bookings.map(function (booking) {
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
                        {zone.label} · {zone.areaName}
                      </option>
                    );
                  })}
                </select>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}

export default AssignmentPanel;
