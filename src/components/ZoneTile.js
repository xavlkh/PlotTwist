import React from 'react';
import '../styles/ZoneTile.css';

const TRAIT_LABELS = {
  hasPower: 'Power',
  wideAisle: 'Wide aisle',
  corner: 'Corner',
};

function ZoneTile(props) {
  let tileClass = 'zone-tile';

  if (props.activeBookings.length > 0) {
  tileClass += ' zone-tile--occupied';
  }

  if (props.conflict.level === 'red') {
    tileClass += ' zone-tile--red';
  }
  if (props.conflict.level === 'amber') {
    tileClass += ' zone-tile--amber';
  }

  let traitsText = 'No special traits';
  if (props.zone.traits.length > 0) {
    traitsText = props.zone.traits
      .map(function (trait) {
        return TRAIT_LABELS[trait] || trait;
      })
      .join(' · ');
  }

  return (
    <article className={tileClass}>
      <div className="zone-tile__top">
        <span className="zone-tile__label">Booth {props.zone.label}</span>
        {props.conflict.level !== 'none' && (
          <span className="zone-tile__badge">
            {props.conflict.level === 'red'
              ? 'Hard clash'
              : 'Neighbour clash'}
          </span>
        )}
      </div>

      <span className="zone-tile__area">{props.zone.areaName}</span>

      <div className="zone-tile__bookings">
        {props.activeBookings.length === 0 ? (
          <span className="zone-tile__empty">Open</span>
        ) : (
          props.activeBookings.map(function (booking) {
            return (
              <span className="zone-tile__booking" key={booking.id}>
                {booking.title}
              </span>
            );
          })
        )}
      </div>

      <span className="zone-tile__traits">{traitsText}</span>

      {props.conflict.reasons.map(function (reason) {
        return (
          <span className="zone-tile__reason" key={reason}>
            {reason}
          </span>
        );
      })}
    </article>
  );
}

export default ZoneTile;
