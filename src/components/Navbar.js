import React from 'react';
import '../styles/Navbar.css';

function Navbar(props) {
  function linkClass(view) {
    if (props.activeView === view) {
      return 'app-navbar__link app-navbar__link--active';
    }

    return 'app-navbar__link';
  }

  return (
    <header className="app-navbar">
      <div className="app-navbar__inner">
        <a className="app-navbar__brand" href="#top" aria-label="PlotTwist home">
          PlotTwist
        </a>

        <nav className="app-navbar__links" aria-label="Main navigation">
          <button
            type="button"
            className={linkClass('floorplan')}
            aria-current={props.activeView === 'floorplan' ? 'page' : undefined}
            onClick={function () {
              props.onNavigate('floorplan');
            }}
          >
            Floorplan
          </button>
          <button
            type="button"
            className={linkClass('schedule')}
            aria-current={props.activeView === 'schedule' ? 'page' : undefined}
            onClick={function () {
              props.onNavigate('schedule');
            }}
          >
            Schedule Lookup
          </button>
          <button
            type="button"
            className={linkClass('space')}
            aria-current={props.activeView === 'space' ? 'page' : undefined}
            onClick={function () {
              props.onNavigate('space');
            }}
          >
            Space Request Form
          </button>
        </nav>

        <label className="app-navbar__event">
          <span>Event</span>

          <select
            aria-label="Active event"
            value={props.activeEventId}
            onChange={function (event) {
              props.onSelectEvent(event.target.value);
            }}
          >
            {props.events.map(function (event) {
              return (
                <option value={event.id} key={event.id}>
                  {event.title}
                </option>
              );
            })}
          </select>
        </label>
      </div>
    </header>
  );
}

export default Navbar;

