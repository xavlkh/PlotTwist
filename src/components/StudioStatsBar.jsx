import React from 'react';

function StudioStatsBar(props) {
  const activeCount = props.activeCount;
  const unassignedCount = props.unassignedCount;
  const conflictCount = props.conflictCount;

  return (
    <section className="studio-stats-bar">
      <div>
        <strong>{activeCount}</strong>
        <span>Active bookings</span>
      </div>

      <div>
        <strong>{unassignedCount}</strong>
        <span>Unassigned requests</span>
      </div>

      <div>
        <strong>{conflictCount}</strong>
        <span>Conflicts</span>
      </div>
    </section>
  );
}

export default StudioStatsBar;