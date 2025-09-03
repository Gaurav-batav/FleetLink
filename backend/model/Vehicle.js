import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  name: String,
  capacityKg: Number,
  tyres: Number
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
