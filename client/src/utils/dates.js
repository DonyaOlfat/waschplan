export function formatDay(isoString) {
  return new Date(isoString).toLocaleDateString('de-DE', {
    timeZone: 'Europe/Berlin',
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
  });
}

export function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString('de-DE', {
    timeZone: 'Europe/Berlin',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatSlot(slot) {
  return `${formatDay(slot.startsAt)} ${formatTime(slot.startsAt)}-${formatTime(slot.endsAt)}`;
}

export function todayInBerlin() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
}

export function addDays(isoDate, days) {
  const date = new Date(isoDate);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function nextOpenDay(isoDate) {
  const isSunday = new Date(isoDate).getUTCDay() === 0;
  return isSunday ? addDays(isoDate, 1) : isoDate;
}

export function startOfWeek(isoDate) {
  const daysSinceMonday = (new Date(isoDate).getUTCDay() + 6) % 7;
  return addDays(isoDate, -daysSinceMonday);
}
