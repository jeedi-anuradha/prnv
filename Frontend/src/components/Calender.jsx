import { useState, useEffect } from "react";
import { fetchAPI } from "../api/api";

const toInputDate = (ddmmyyyy) => {
  const [dd, mm, yyyy] = ddmmyyyy.split("-");
  return `${yyyy}-${mm}-${dd}`;
};

export default function Calendar({ technicianId }) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    const data = await fetchAPI(`/booking?technicianId=${technicianId}`);
    setBookings(data);
  };

  useEffect(() => {
    if (technicianId) loadBookings();
  }, [technicianId]);

  const bookSlot = async () => {
    if (!date || !startTime || !endTime) {
      alert("All fields required");
      return;
    }

    try {
      await fetchAPI("/booking", "POST", {
        technicianId,
        date,
        startTime,
        endTime,
      });

      alert("Booking successful");

      // clear form
      setDate("");
      setStartTime("");
      setEndTime("");

      loadBookings();
    } catch (err) {
      alert(err.message);
      loadBookings();
    }
  };

  const cancelBooking = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;

    await fetchAPI(`/cancel/${id}`, "DELETE");
    loadBookings();
  };

  const renderStatus = (status) => {
    if (status === "BOOKED")
      return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">BOOKED</span>;
    if (status === "EXPIRED")
      return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">EXPIRED</span>;
    if (status === "CANCELLED")
      return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">CANCELLED</span>;
  };

  return (
    <div className="mt-6 p-4">
      {/* BOOK SLOT FORM */}
      <div className="bg-white p-6 rounded-xl shadow-md border max-w-md">
        <h3 className="text-xl font-bold mb-4 text-gray-900">Book Appointment</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Date
            </label>
            <input
              type="date"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time
              </label>
              <input
                type="time"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time
              </label>
              <input
                type="time"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={bookSlot}
            className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* BOOKINGS LIST */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-4 text-gray-900">Appointment History</h3>

        {bookings.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No appointments booked yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {bookings.map((b) => (
              <div key={b._id} className="bg-white p-4 rounded-xl shadow-sm border">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium text-gray-900">
                      {b.date}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {b.startTime} - {b.endTime}
                    </p>
                  </div>
                  <div>
                    {renderStatus(b.status)}
                  </div>
                </div>

                <div className="flex gap-2">
                  {/* CANCEL */}
                  {b.status === "BOOKED" && (
                    <button
                      className="px-4 py-2 bg-red-100 text-red-700 font-medium rounded-lg hover:bg-red-200 transition duration-200"
                      onClick={() => cancelBooking(b._id)}
                    >
                      Cancel Booking
                    </button>
                  )}

                  {/* BOOK AGAIN (EXPIRED + CANCELLED) */}
                  {(b.status === "EXPIRED" || b.status === "CANCELLED") && (
                    <button
                      className="px-4 py-2 bg-green-100 text-green-700 font-medium rounded-lg hover:bg-green-200 transition duration-200"
                      onClick={() => {
                        setDate(toInputDate(b.date));
                        setStartTime(b.startTime);
                        setEndTime(b.endTime);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      Book Again
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}