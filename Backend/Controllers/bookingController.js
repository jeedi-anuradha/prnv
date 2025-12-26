const Booking = require('../Models/Booking')
const Notification = require('../Models/Notification')


const parseBookingDate = (date, time) => {
  let dd, mm, yyyy;

  const parts = date.split("-");
  if (parts[0].length === 4) {
    [yyyy, mm, dd] = parts;
  } else {
    [dd, mm, yyyy] = parts;
  }

  const [hh, min] = time.split(":");

  return new Date(
    Number(yyyy),
    Number(mm) - 1,
    Number(dd),
    Number(hh),
    Number(min)
  );
};

exports.createBooking = async (req, res) => {
  try {
    const { technicianId, category, date, startTime, endTime } = req.body;
    const userId = req.user.userId;
    const now = new Date();

    const oldBookings = await Booking.find({
      technicianId,
      status: "BOOKED"
    });

    for (let b of oldBookings) {
      const end = parseBookingDate(b.date, b.endTime);
      if (now > end) {
        b.status = "EXPIRED";
        await b.save();
      }
    }

    const conflict = await Booking.findOne({
      technicianId,
      date,
      status: "BOOKED",
      startTime: { $lt: endTime },
      endTime: { $gt: startTime }
    });

    if (conflict) {
      return res.status(409).json({ msg: "Slot already booked" });
    }

    const booking = await Booking.create({
      userId,
      technicianId,
      category,
      date,
      startTime,
      endTime
    });

    await Notification.create({
      technicianId,
      message: `New booking on ${date} from ${startTime} to ${endTime}`
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ msg: "Booking not found" });
    }

    if (booking.status !== "BOOKED") {
      return res.status(400).json({ msg: "Cannot cancel this booking" });
    }

    booking.status = "CANCELLED";
    await booking.save();

    res.json({ msg: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getBookingsByTechnician = async (req, res) => {
  try {
    const { technicianId } = req.query;
    const now = new Date();

    const bookings = await Booking.find({ technicianId });

    for (let booking of bookings) {
      if (booking.status === "BOOKED") {
        const end = parseBookingDate(booking.date, booking.endTime);
        if (now > end) {
          booking.status = "EXPIRED";
          await booking.save();
        }
      }
    }

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
