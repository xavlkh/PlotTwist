import React from 'react';
import './Navbar.css';

function Navbar(props) {
  return (
    <header className="app-navbar">
      <div className="app-navbar__inner">
        <a className="app-navbar__brand" href="#top" aria-label="PlotTwist home">
          PlotTwist
        </a>

        <nav className="app-navbar__links" aria-label="Main navigation">
          <button
            type="button"
            className="app-navbar__link"
            onClick={function () {
              props.onNavigate('floorplan');
            }}
          >
            Floorplan
          </button>
          <button
            type="button"
            className="app-navbar__link"
            onClick={function () {
              props.onNavigate('schedule');
            }}
          >
            Schedule Lookup
          </button>
          <button
            type="button"
            className="app-navbar__link"
            onClick={function () {
              props.onNavigate('space');
            }}
          >
            Space Request Form
          </button>
        </nav>

        <span className="app-navbar__event">
          {props.eventName || 'No event selected'}
        </span>
      </div>
    </header>
  );
}

export default Navbar;

