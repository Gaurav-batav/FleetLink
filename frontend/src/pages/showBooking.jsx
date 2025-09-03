import { useState, useEffect } from "react";
import axios from "axios";

function ShowBooking() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookings"); 
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);


  return (
    <div className="page-container max-w-4xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">All Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        bookings.map((b) => (
          <div key={b._id} className="border p-4 mb-3 rounded shadow flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-800">
                Vehicle: {b.vehicleId?.name} – {b.vehicleId?.capacityKg } Kg
              </p>
              <p>
                From: {b.fromPincode} → To: {b.toPincode}
              </p>
              <p>
                Start: {new Date(b.startTime).toLocaleString()} | End:{" "}
                {new Date(b.endTime).toLocaleString()}
              </p>
              <p>Status: {b.status}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ShowBooking;
