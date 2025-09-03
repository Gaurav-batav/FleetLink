import Booking from "../model/Booking.js";
import Vehicle from "../model/Vehicle.js";

//calculate duration
function estimateHours(from, to) {
  return Math.abs(parseInt(to) - parseInt(from)) % 24;
}

export const bookVehicle = async (req, res) => {
  try {
    const { vehicleId, fromPincode, toPincode, startTime, customerId} = req.body;
    if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
      return res.status(400).json({ error: "All fields are required" });
    }
    // check vehicle exists
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    const hours = estimateHours(fromPincode, toPincode);
    const start = new Date(startTime);
    const end = new Date(start);
    end.setHours(end.getHours() + hours);

    const conflict = await Booking.findOne({
      vehicleId,
      startTime: { $lt: end },
      endTime: { $gt: start },
    });

    if (conflict) {
      return res.status(409).json({ error: "Vehicle already booked in this time" });
    }

    // booking
    const booking = new Booking({
      vehicleId,fromPincode,toPincode,
      startTime: start,endTime: end,customerId
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: "Error booking vehicle" });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("vehicleId", "name capacityKg"); 
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Error fetching bookings" });
  }
};


