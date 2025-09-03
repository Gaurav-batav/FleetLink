import Vehicle from "../model/Vehicle.js";
import Booking from "../model/Booking.js";

//calculate duration
function estimateHours(from, to) {
  return Math.abs(parseInt(to) - parseInt(from)) % 24;
}

//add a new vehicle

export const addVehicle = async (req, res) => {
  try {
    const { name, capacityKg, tyres } = req.body;

    if (!name || !capacityKg || !tyres) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const vehicle = new Vehicle({ name, capacityKg, tyres });
    await vehicle.save();
    res.status(201).json(vehicle);
  } catch (err) {
    res.status(500).json({ error: "Error adding vehicle" });
  }
};

//search available vehicles

export const getAvailableVehicles = async (req, res) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ error: "Missing query parameters" });
    }

    const hours = estimateHours(fromPincode, toPincode);
    const start = new Date(startTime);
    const end = new Date(start);
    end.setHours(end.getHours() + hours);

    const vehicles = await Vehicle.find({ capacityKg: { $gte: capacityRequired } });

    // find bookings that overlap
    const bookings = await Booking.find({
      startTime: { $lt: end },
      endTime: { $gt: start },
    });

    const busyIds = bookings.map((b) => String(b.vehicleId));

    // filter out busy ones
    const freeVehicles = vehicles.filter((v) => !busyIds.includes(String(v._id)));

    res.json(
      freeVehicles.map((v) => ({
        ...v.toObject(),
        estimatedRideDurationHours: hours,
      }))
    );
  } catch (err) {
    res.status(500).json({ error: "Error fetching vehicles" });
  }
};
