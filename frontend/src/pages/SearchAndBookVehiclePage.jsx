import { useState } from "react";
import axios from "axios";
import "./Form.css";

function SearchAndBookVehiclePage() {
  const [searchData, setSearchData] = useState({
    capacityRequired: "", fromPincode: "",toPincode: "",startTime: "",
  });
  const [vehicles, setVehicles] = useState([]);
  const [bookingStatus, setBookingStatus] = useState({});
  const [searched, setSearched] = useState(false); 

  const handleChange = (e) => {
       setSearchData({ ...searchData, [e.target.name]: e.target.value });
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/vehicles/search", {
        params: searchData,
         });
      setVehicles(res.data);
      setBookingStatus({});
   setSearched(true); 
    } catch (err) {
      console.error("Search error", err);
    }
  };
  const handleBook = async (vehicleId) => {
    try {
      await axios.post("http://localhost:5000/api/bookings", {
        vehicleId,
    fromPincode: searchData.fromPincode,
        toPincode: searchData.toPincode,
        startTime: searchData.startTime,
        customerId: "Customer-1",
      });
    alert("Vehicle Successfully Booked!");
    handleSearch();

      setBookingStatus((prev) => ({ ...prev, [vehicleId]: "success" }));
    } catch (err) {
      setBookingStatus((prev) => ({ ...prev, [vehicleId]: "failed" }));
    }
  };

  return (
    <div className="page-container">
      <div className="form-box">
        <h2>Search Vehicle</h2>
         <form onSubmit={(e) => { e.preventDefault(); 
          handleSearch();}} >

        <input type="number" name="capacityRequired" placeholder="Capacity (kg)"
          value={searchData.capacityRequired} onChange={handleChange}
          className="border p-2 m-1 w-full" required  />
        <input type="text" name="fromPincode"placeholder="From Pincode"
          value={searchData.fromPincode}
          onChange={(e) => {
         if (/^\d{0,6}$/.test(e.target.value)) {
         handleChange(e);} }}
         minLength={6} maxLength={6}className="border p-2 m-1 w-full" required/>
        <input type="text" name="toPincode" placeholder="To Pincode"
        value={searchData.toPincode}
        onChange={(e) => {
        if (/^\d{0,6}$/.test(e.target.value)) {
        handleChange(e); }}}
        minLength={6} maxLength={6} className="border p-2 m-1 w-full"required />
        <input type="datetime-local" name="startTime"
          value={searchData.startTime} onChange={handleChange}
          className="border p-2 m-1 w-full" required/>
        <button type="submit" onClick={handleSearch}
          className="bg-blue-500 text-white p-2 rounded w-full" >
          Search
        </button>
        </form>
      </div>

      {searched && (
      <div className="mt-6 w-full max-w-2xl mx-auto">
          <h3 className="text-lg font-bold mb-3">Available Vehicles</h3>
        {vehicles.length === 0 ? (
            <p className="text-gray-600">No vehicles found</p>
       ) : ( vehicles.map((v) => (
        <div key={v._id} className="border bg-white p-3 mb-3 rounded shadow flex justify-between items-center">
          <div>
            <p className="font-semibold text-gray-800">
              {v.name} – {v.capacityKg} Kg
            </p>
            <p className="text-gray-600 text-sm">
              Estimated: {v.estimatedRideDurationHours} hrs
            </p>
          </div>
          <div>
            {bookingStatus[v._id] === "success" ?(
                     <span className="text-green-600 font-bold">✅ Booked</span>
            ) : bookingStatus[v._id] === "failed" ? (
              <span className="text-red-600 font-bold">❌ Failed</span>
            ) : ( <button
                type="button" onClick={() => handleBook(v._id)} >
                Book
              </button>
            )}
          </div>
        </div>
        )) )}
        </div>
      )}
    </div>
  );
}

export default SearchAndBookVehiclePage;
