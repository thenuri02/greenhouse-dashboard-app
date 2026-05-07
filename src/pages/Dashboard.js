import { useEffect, useState } from "react";
import Papa from "papaparse";
import dataFile from "../data/final_dataset_balanced_lux.csv";
import TemperatureChart from "../components/TemperatureChart";
import HumidityChart from "../components/HumidityChart";
import SoilMoistureChart from "../components/SoilMoistureChart";
import LightChart from "../components/LightChart";
import CO2Chart from "../components/CO2Chart";
import CropTypeChart from "../components/CropTypeChart";
import IrrigationChart from "../components/IrrigationChart";
import InsightsPanel from "../components/InsightsPanel";
import "../styles/dashboard.css";
import SummaryCards from "../components/SummaryCards";
import ChatbotPanel from "../components/ChatbotPanel";

function Dashboard() {
  const [data, setData] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState("All");

  useEffect(() => {
    Papa.parse(dataFile, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        setData(results.data);
        console.log("CSV Data:", results.data);
      },
    });
  }, []);

  const filteredData =
    selectedCrop === "All"
      ? data
      : data.filter(
          (row) => row.crop_type?.toLowerCase() === selectedCrop.toLowerCase()
        );

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard Home</h2>

      <p>Total rows loaded: {filteredData.length}</p>

      <div className="filter-box">
        <label style={{ marginRight: "10px", fontWeight: "bold" }}>
          Filter by Crop Type:
        </label>

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Tomato">Tomato</option>
          <option value="Chili">Chili</option>
        </select>
      </div>

      {filteredData.length > 0 && <SummaryCards data={filteredData} />}

      {filteredData.length > 0 && (
        <div className="card-grid">
          <div className="card">
            <TemperatureChart data={filteredData} />
          </div>

          <div className="card">
            <HumidityChart data={filteredData} />
          </div>

          <div className="card">
            <SoilMoistureChart data={filteredData} />
          </div>

          <div className="card">
            <LightChart data={filteredData} />
          </div>

          <div className="card">
            <CO2Chart data={filteredData} />
          </div>

          <div className="card">
            <CropTypeChart data={filteredData} />
          </div>

          <div className="card">
            <IrrigationChart data={filteredData} />
          </div>

          <div className="card">
            <InsightsPanel data={filteredData} />
          </div>
        </div>
      )}

      <ChatbotPanel data={filteredData} />
    </div>
  );
}

export default Dashboard;
