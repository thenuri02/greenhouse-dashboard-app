import { useEffect, useState } from "react";
import Papa from "papaparse";
import Layout from "../components/Layout";
import dataFile from "../data/final_dataset_balanced_lux.csv";
import TemperatureChart from "../components/TemperatureChart";
import HumidityChart from "../components/HumidityChart";
import SoilMoistureChart from "../components/SoilMoistureChart";
import LightChart from "../components/LightChart";
import CO2Chart from "../components/CO2Chart";
import "../styles/dashboard.css";

function Analytics() {
  const [data, setData] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState("All");
  const [startDate, setStartDate] = useState("2024-06-23");
  const [endDate, setEndDate] = useState("2024-06-23");

  useEffect(() => {
    Papa.parse(dataFile, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        setData(results.data);
      },
    });
  }, []);

  const filteredData = data.filter((row) => {
    const cropMatch =
      selectedCrop === "All" ||
      row.crop_type?.toLowerCase() === selectedCrop.toLowerCase();

    const rowDate = row.harvest_date;

    const startMatch = !startDate || rowDate >= startDate;
    const endMatch = !endDate || rowDate <= endDate;

    return cropMatch && startMatch && endMatch;
  });

  return (
    <Layout title="Analytics">
      <div className="dashboard-container">
        <div className="filter-box">
          <div style={{ marginBottom: "10px" }}>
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

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <div>
              <label style={{ marginRight: "10px", fontWeight: "bold" }}>
                Start Date:
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
            </div>

            <div>
              <label style={{ marginRight: "10px", fontWeight: "bold" }}>
                End Date:
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          </div>
        </div>

        {filteredData.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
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
              <h3 style={{ marginTop: 0, color: "#2f5d31" }}>
                Analytical Insights
              </h3>
              <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
                <li>Temperature trend helps identify heat stress patterns.</li>
                <li>Humidity changes can indicate ventilation issues.</li>
                <li>Soil moisture patterns support irrigation decisions.</li>
                <li>Light intensity helps assess photosynthesis conditions.</li>
                <li>CO₂ levels help monitor air quality and circulation.</li>
              </ul>
            </div>
          </div>
        ) : (
          <p style={{ fontWeight: "bold" }}>No data found for this selection.</p>
        )}
      </div>
    </Layout>
  );
}

export default Analytics;