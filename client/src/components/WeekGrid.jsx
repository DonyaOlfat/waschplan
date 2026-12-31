import {
  formatDay,
  formatTime,
  formatSlot,
  todayInBerlin,
  addDays,
  startOfWeek,
} from '../utils/dates.js';

const SLOTS_PER_DAY = 8;
const WEEKS_AHEAD = 3;
const dayIndexes = [0, 1, 2, 3, 4, 5];
const timeIndexes = [0, 1, 2, 3, 4, 5, 6, 7];
const STATUS_LABELS = {
  mine: 'Mine',
  booked: 'Booked',
  past: 'Past',
  broken: 'Broken',
  affected: 'On hold',
};

function WeekGrid({
  week,
  machine,
  hasMachines,
  isAdmin,
  bookingMessage,
  onPreviousWeek,
  onNextWeek,
  onBook,
}) {
  if (!week) {
    let text = 'Choose a machine to see its week.';
    if (!hasMachines) {
      text = isAdmin
        ? 'Click "Manage" in the Machines card to add your first machine.'
        : 'No machines yet. An admin of your building can add them.';
    }
    return <p className="empty">{text}</p>;
  }

  const currentWeek = startOfWeek(todayInBerlin());
  const lastWeek = addDays(currentWeek, WEEKS_AHEAD * 7);

  return (
    <>
      <div className="card-header">
        <h2>{machine.name}</h2>
        <div className="week-nav">
          <button
            type="button"
            className="btn-light"
            onClick={onPreviousWeek}
            disabled={week.weekStart <= currentWeek}
          >
            <span aria-hidden="true">‹</span> Previous week
          </button>
          <button
            type="button"
            className="btn-light"
            onClick={onNextWeek}
            disabled={week.weekStart >= lastWeek}
          >
            Next week <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      {bookingMessage && <p className="card-message">{bookingMessage}</p>}
      <div className="week-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Time</th>
              {dayIndexes.map((dayIndex) => (
                <th scope="col" key={dayIndex}>
                  {formatDay(week.slots[dayIndex * SLOTS_PER_DAY].startsAt)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeIndexes.map((timeIndex) => (
              <tr key={timeIndex}>
                <th scope="row">
                  {formatTime(week.slots[timeIndex].startsAt)}-
                  {formatTime(week.slots[timeIndex].endsAt)}
                </th>
                {dayIndexes.map((dayIndex) => {
                  const slot = week.slots[dayIndex * SLOTS_PER_DAY + timeIndex];
                  return (
                    <td key={slot.startsAt} className={'slot slot--' + slot.status}>
                      {slot.status === 'free' ? (
                        <button
                          type="button"
                          className="btn-book"
                          onClick={() => onBook(slot)}
                          aria-label={'Book ' + formatSlot(slot)}
                        >
                          Book
                        </button>
                      ) : (
                        STATUS_LABELS[slot.status]
                      )}
                      {(slot.status === 'booked' || slot.status === 'affected') && (
                        <span className="slot-name">{slot.bookedBy}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WeekGrid;
