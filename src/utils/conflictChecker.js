// Conflict rules for the Floorplan Studio.
// A booking is active at an hour when startHour <= hour < endHour.

export function isBookingActiveAtHour(booking, hour) {
  return booking.startHour <= hour && hour < booking.endHour;
}

export function formatHour(hour) {
  return String(hour).padStart(2, '0') + ':00';
}


function addReason(zoneResult, level, reason) {
  if (zoneResult.reasons.indexOf(reason) === -1) {
    zoneResult.reasons.push(reason);
  }

  if (level === 'red') {
    zoneResult.level = 'red';
  } else if (zoneResult.level !== 'red') {
    zoneResult.level = 'amber';
  }
}

function isNeighbour(zoneA, zoneB) {
  return (
    Math.abs(zoneA.row - zoneB.row) + Math.abs(zoneA.col - zoneB.col) === 1
  );
}

function getSpreadClashReason(tagA, tagB) {
  if (
    (tagA === 'Loud' && tagB === 'Quiet') ||
    (tagA === 'Quiet' && tagB === 'Loud')
  ) {
    return 'Loud next to Quiet';
  }

  if (tagA === 'HighQueue' && tagB === 'HighQueue') {
    return 'Two HighQueue tables side by side';
  }

  return null;
}

export function checkConflicts(zones, bookings, hour) {
  const byZone = {};

  zones.forEach(function (zone) {
    byZone[zone.id] = { level: 'none', reasons: [] };
  });

  const activeBookings = bookings.filter(function (booking) {
    return booking.zoneId !== null && isBookingActiveAtHour(booking, hour);
  });

  // Hard clash: two active bookings on the same zone.
  zones.forEach(function (zone) {
    const zoneBookings = activeBookings.filter(function (booking) {
      return booking.zoneId === zone.id;
    });

    if (zoneBookings.length > 1) {
      let overlapStart = zoneBookings[0].startHour;
      let overlapEnd = zoneBookings[0].endHour;

      zoneBookings.forEach(function (booking) {
        if (booking.startHour > overlapStart) {
          overlapStart = booking.startHour;
        }
        if (booking.endHour < overlapEnd) {
          overlapEnd = booking.endHour;
        }
      });

      addReason(
        byZone[zone.id],
        'red',
        'Double-booked ' +
          formatHour(overlapStart) +
          '-' +
          formatHour(overlapEnd)
      );
    }

    // Hard clash: a required trait is missing from the zone.
    zoneBookings.forEach(function (booking) {
      const missingTraits = booking.requires.filter(function (trait) {
        return zone.traits.indexOf(trait) === -1;
      });

      if (missingTraits.length > 0) {
        addReason(
          byZone[zone.id],
          'red',
          'Missing required trait for ' +
            booking.title +
            ': ' +
            missingTraits.join(', ')
        );
      }
    });
  });

  // Neighbour clash: active bookings in adjacent zones have clashing tags.
  for (let i = 0; i < activeBookings.length; i++) {
    for (let j = i + 1; j < activeBookings.length; j++) {
      const booking = activeBookings[i];
      const otherBooking = activeBookings[j];

      if (booking.zoneId === otherBooking.zoneId) {
        continue;
      }

      const zone = zones.find(function (item) {
        return item.id === booking.zoneId;
      });
      const otherZone = zones.find(function (item) {
        return item.id === otherBooking.zoneId;
      });

      if (!zone || !otherZone || !isNeighbour(zone, otherZone)) {
        continue;
      }

      const reason = getSpreadClashReason(
        booking.spreadTag,
        otherBooking.spreadTag
      );
      if (reason) {
        addReason(byZone[zone.id], 'amber', reason);
        addReason(byZone[otherZone.id], 'amber', reason);
      }
    }
  }

  // Dead zone: an area has no active Anchor booking.
  const areaNames = [];
  zones.forEach(function (zone) {
    if (areaNames.indexOf(zone.areaName) === -1) {
      areaNames.push(zone.areaName);
    }
  });

  const deadZones = [];
  areaNames.forEach(function (areaName) {
    const areaZones = zones.filter(function (zone) {
      return zone.areaName === areaName;
    });
    const areaBookings = activeBookings.filter(function (booking) {
      return areaZones.some(function (zone) {
        return zone.id === booking.zoneId;
      });
    });
    const hasAnchor = areaBookings.some(function (booking) {
      return booking.drawLevel === 'Anchor';
    });

    if (!hasAnchor) {
      deadZones.push(areaName);
    }
  });

  return { byZone: byZone, deadZones: deadZones };
}
