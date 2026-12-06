export function getTimingColor(hour) {
  if (hour < 12) {
    return 'blue';
  }

  if (hour < 15) {
    return 'red';
  }

  if (hour < 18) {
    return 'yellow';
  }

  return 'purple';
}

export function formatTimingHour(hour) {
  const wholeHour = Math.floor(hour);
  const minutes = hour % 1 === 0.5 ? '30' : '00';

  return (
    String(wholeHour).padStart(2, '0') +
    ':' +
    minutes
  );
}