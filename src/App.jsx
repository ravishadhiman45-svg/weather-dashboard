import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CurrentWeather from "./pages/CurrentWeather";
import HistoricalWeather from "./pages/HistoricalWeather";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-slate-50 min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<CurrentWeather />} />
          <Route path="/historical" element={<HistoricalWeather />} />
          <Route path="*" element={<CurrentWeather />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
