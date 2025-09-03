import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddVehiclePage from "./pages/AddVehiclePage";
import SearchAndBookVehiclePage from "./pages/SearchAndBookVehiclePage";
import ShowBooking from "./pages/showBooking";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/add" element={<AddVehiclePage />} />
        <Route path="/search" element={<SearchAndBookVehiclePage />} />
        <Route path="/showBooking" element={<ShowBooking />} /> 
        <Route path="*" element={<SearchAndBookVehiclePage />} /> 
      </Routes>
    </Router>
  );
}

export default App;
