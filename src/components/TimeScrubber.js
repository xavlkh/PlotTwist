import React from 'react';
import '../styles/TimeScrubber.css';

function TimeScrubber(props) {
    return (
        <div className="time-scrubber">

        <label htmlFor="time-slider">
            Selected time: {String(props.selectedHour).padStart(2, '0')}:00
        </label>

        <input id='time-slider'
            type="range"
            min={props.startHour}
            max={props.endHour}
            step="1"
            value={props.selectedHour}
            onChange={(event) =>
                props.onHourChange(Number(event.target.value))
            }
        />
        </div>
    );
}

export default TimeScrubber;
