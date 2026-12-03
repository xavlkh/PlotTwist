import React from 'react';

function ParticipantSidebar(props) {
    let participantContent;

    if (!props.bookings || props.bookings.length === 0) {
        participantContent = <p>No participants available.</p>;
    } else {
        participantContent = (
        <ul>
            {props.bookings.map(function (participant) {
            let participantName = participant.id;

            if (
                participant.name !== undefined &&
                participant.name !== null
            ) {
                participantName = participant.name;
            } else if (
                participant.title !== undefined &&
                participant.title !== null
            ) {
                participantName = participant.title;
            }

            let assignmentStatus = 'Unassigned';

            if (
                participant.zoneId !== undefined &&
                participant.zoneId !== null
            ) {
                assignmentStatus =
                'Assigned to ' + participant.zoneId;
            }

            let isSelected =
                participant.id === props.selectedParticipantId;

            return (
                <li key={participant.id}>
                <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={function () {
                    if (props.onParticipantSelect) {
                        props.onParticipantSelect(participant.id);
                    }
                    }}
                >
                    <span>{participantName}</span>
                    <span>Assignment: {assignmentStatus}</span>
                </button>
                <select
                value={participant.zoneId || ''}
                onChange={function (event) {
                    props.onAssign(participant.id, event.target.value);
                }}
                >
                <option value="">Unassigned</option>

                {props.zones.map(function (zone) {
                    return (
                    <option key={zone.id} value={zone.id}>
                        {zone.label}
                    </option>
                    );
                })}
                </select>
                </li>
            );
            })}
        </ul>
        );
    }

    return (
        <aside className="participant-sidebar">
        <h2>Participants</h2>
        <p>Select a participant, then choose a booth on the floorplan.</p>
        {participantContent}
        </aside>
    );
}

export default ParticipantSidebar;