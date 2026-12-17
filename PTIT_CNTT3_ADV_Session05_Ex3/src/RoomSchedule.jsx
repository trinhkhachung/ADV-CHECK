import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [roomsError, setRoomsError] = useState('');

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [bookingsError, setBookingsError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setRooms(data);
        if (data.length > 0) {
          setSelectedRoomId(String(data[0].id));
        }
        setLoadingRooms(false);
      })
      .catch((err) => {
        if (!active) return;
        setRoomsError(err.message || 'Không tải được danh sách phòng');
        setLoadingRooms(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedRoomId) return;
    let active = true;
    setLoadingBookings(true);
    setBookingsError('');
    fetch(`/api/bookings?roomId=${encodeURIComponent(selectedRoomId)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được lịch của phòng này');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setBookings(data);
        setLoadingBookings(false);
      })
      .catch((err) => {
        if (!active) return;
        setBookingsError(err.message || 'Không tải được lịch của phòng này');
        setLoadingBookings(false);
      });
    return () => {
      active = false;
    };
  }, [selectedRoomId]);

  if (loadingRooms) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (roomsError) {
    return <p className="error-text">{roomsError}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section className="room-schedule" aria-label="Lịch theo phòng">
      <div className="room-schedule-filter">
        <label htmlFor="room-schedule-select">
          Chọn phòng
          <select
            id="room-schedule-select"
            value={selectedRoomId}
            onChange={(event) => setSelectedRoomId(event.target.value)}
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} ({room.capacity} người)
              </option>
            ))}
          </select>
        </label>
      </div>

      {loadingBookings ? (
        <p className="status-text">Đang tải lịch đặt phòng...</p>
      ) : bookingsError ? (
        <p className="error-text">{bookingsError}</p>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này hiện chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
