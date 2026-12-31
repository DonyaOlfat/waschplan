import { formatSlot } from '../utils/dates';

function MyBookings({ bookings, onCancel }) {
  if (bookings.length === 0) {
    return <p className="empty">You have no upcoming bookings.</p>;
  }
  return (
    <ul>
      {bookings.map((booking) => (
        <li key={booking.id} className="booking-item">
          <div>
            <p>{formatSlot(booking)}</p>
            <p className="booking-machine">{booking.machine.name}</p>
            {booking.status === 'AFFECTED' && (
              <p className="status status--danger">On hold: machine is broken.</p>
            )}
          </div>
          <button
            type="button"
            className="btn-danger"
            onClick={() => onCancel(booking)}
            aria-label={'Cancel ' + booking.machine.name + ' ' + formatSlot(booking)}
          >
            Cancel
          </button>
        </li>
      ))}
    </ul>
  );
}

export default MyBookings;
