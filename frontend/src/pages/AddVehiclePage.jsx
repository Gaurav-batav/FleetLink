import { useState } from "react";
import axios from "axios";
import "./Form.css";

const AddVehiclePage = () => {
  const [formData, setFormData] = useState({ name: "", capacityKg: "", tyres: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/vehicles", formData);
         alert("Vehicle Added! ");
         setFormData({ name: "", capacityKg: "", tyres: "" });
    } catch (err) {
      alert(" Error adding vehicle");
    }
  };

  return (
    <div className="page-container">
      <div className="form-box">
        <h2>Add Vehicle</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name"placeholder="Vehicle Name"
             value={formData.name} onChange={handleChange} required/>
          <input type="number" name="capacityKg" placeholder="Capacity (Kg)"
             value={formData.capacityKg} onChange={handleChange} required/>
          <input type="number" name="tyres" placeholder="Tyres"
            value={formData.tyres} onChange={handleChange} required />
          <button type="submit">Add Vehicle</button>
        </form>
      </div>
    </div>
  );
};

export default AddVehiclePage;
