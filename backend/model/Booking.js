import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  fromPincode: String,
  toPincode: String,
  startTime: Date,
  endTime: Date,
  customerId: String,
  status: { type: String, enum: ["booked", "cancelled"], default: "booked" }
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
