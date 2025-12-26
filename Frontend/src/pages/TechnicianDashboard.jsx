import { useEffect, useState } from "react";
import { fetchAPI } from "../api/api";

export default function TechnicianDashboard() {
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch bookings
  const getBookings = async () => {
    try {
      const data = await fetchAPI("/booking"); // use technician's bookings endpoint
      setBookings(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  // Fetch notifications
  const getNotifications = async () => {
    try {
      const data = await fetchAPI("/notifications");
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.isRead).length);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getBookings();
    getNotifications();

    // Optional: refresh notifications every 30s
    const interval = setInterval(getNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Bookings</h2>
        <div className="relative">
          <button className="btn">Notifications</button>
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
              {unreadCount}
            </span>
          )}
        </div>
      </div>

      {/* Bookings List */}
      <div>
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          bookings.map(b => (
            <div key={b._id} className="border p-3 my-2 rounded shadow-sm">
              <p>
                <strong>User:</strong> {b.userId?.name} ({b.userId?.email})
              </p>
              <p>
                <strong>Category:</strong> {b.category}
              </p>
              <p>
                <strong>Time:</strong> {b.date} {b.startTime} - {b.endTime}
              </p>
              <p>
                <strong>Status:</strong> {b.status}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Notifications List */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Notifications</h3>
        {notifications.length === 0 ? (
          <p>No notifications.</p>
        ) : (
          notifications.map(n => (
            <div
              key={n._id}
              className={`border p-2 my-1 rounded ${
                n.isRead ? "bg-gray-100" : "bg-yellow-100"
              }`}
            >
              {n.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
