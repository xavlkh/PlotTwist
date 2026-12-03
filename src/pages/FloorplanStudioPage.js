import React from 'react';
import TimeScrubber from '../components/TimeScrubber';
import FloorGrid from '../components/FloorGrid';
import AssignmentPanel from '../components/AssignmentPanel';
import {
  checkConflicts,
  formatHour,
  isBookingActiveAtHour,
} from '../utils/conflictChecker';
import '../styles/FloorplanStudioPage.css';

function FloorplanStudioPage(props) {
  const conflicts = checkConflicts(
    props.zones,
    props.bookings,
    props.selectedHour
  );
  const activeBookings = props.bookings.filter(function (booking) {
    return isBookingActiveAtHour(booking, props.selectedHour);
  });

  return (
    <main className="studio-page">
      <header className="studio-header">
        <div>
          <h1>Floorplan Studio</h1>
          <p className="studio-subtitle">
            {props.event.title} · {props.event.eventDate}
          </p>
        </div>
        <p className="studio-hour">
          Showing {formatHour(props.selectedHour)}
        </p>
      </header>

      <TimeScrubber
        selectedHour={props.selectedHour}
        startHour={props.event.startHour}
        endHour={props.event.endHour}
        onHourChange={props.onHourChange}
      />

      <div className="studio-layout">
        <section className="floorplan-panel">
          <div className="panel-head">
            <div>
              <h2>Floor plan</h2>
              <p>
                {props.zones.length} booths · {props.event.rows} rows ×{' '}
                {props.event.cols} columns
              </p>
            </div>
            <div className="studio-legend">
              <span className="legend legend--red">Hard clash</span>
              <span className="legend legend--amber">Neighbour clash</span>
              <span className="legend legend--blue">Dead zone</span>
            </div>
          </div>

          <FloorGrid
            zones={props.zones}
            bookings={props.bookings}
            selectedHour={props.selectedHour}
            conflictsByZone={conflicts.byZone}
            cols={props.event.cols}
          />

          {conflicts.deadZones.length > 0 && (
            <p className="dead-zone-notice">
              <strong>
                {conflicts.deadZones.length === 1 ? 'Dead zone:' : 'Dead zones:'}
              </strong>{' '}
              {conflicts.deadZones.join(', ')}{' '}
              {conflicts.deadZones.length === 1 ? 'has' : 'have'} no Anchor
              draw at {formatHour(props.selectedHour)}.
            </p>
          )}
        </section>

        <AssignmentPanel
          bookings={activeBookings}
          zones={props.zones}
          onAssignBooking={props.onAssignBooking}
        />
      </div>
    </main>
  );
}

export default FloorplanStudioPage;
