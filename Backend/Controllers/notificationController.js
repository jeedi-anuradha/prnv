const mongoose=require('mongoose')
const Notification = require("../Models/Notification");

exports.getTechnicianNotifications = async (req, res) => {
  try {
    if (req.user.role !== "TECHNICIAN") {
    return res.status(403).json({ msg: "Only technicians can see notifications" });
}
    const technicianId =new mongoose.Types.ObjectId(req.user.userId);
    const notifications = await Notification.find({ technicianId }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

