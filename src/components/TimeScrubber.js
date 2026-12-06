import React from 'react';
import { getTimingColor, formatTimingHour } from '../utils/timingColors';
import '../styles/TimeScrubber.css';

function TimeScrubber(props) {
  return (
    <div
      className={
        'time-scrubber time-scrubber--' +
        getTimingColor(props.selectedHour)
      }
    >
      <label htmlFor="time-slider">
        Selected time: {formatTimingHour(props.selectedHour)}
      </label>

      <input
        id="time-slider"
        type="range"
        min={props.startHour}
        max={props.endHour}
        step="0.5"
        value={props.selectedHour}
        onChange={(event) =>
          props.onHourChange(Number(event.target.value))
        }
      />
    </div>
  );
}

export default TimeScrubber;