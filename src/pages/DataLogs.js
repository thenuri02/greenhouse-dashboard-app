import { useEffect, useState } from "react";
import Papa from "papaparse";
import Layout from "../components/Layout";
import dataFile from "../data/final_dataset_balanced_lux.csv";

function DataLogs() {
  const [data, setData] = useState([]);
  const [selectedSensor, setSelectedSensor] = useState("All");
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

  const uniqueSensors = [
    ...new Set(data.map((row) => row.sensor_id).filter(Boolean)),
  ];

  const filteredData = data.filter((row) => {
    const sensorMatch =
      selectedSensor === "All" || row.sensor_id === selectedSensor;

    const rowDate = row.harvest_date || "";
    const startMatch = !startDate || rowDate >= startDate;
    const endMatch = !endDate || rowDate <= endDate;

    return sensorMatch && startMatch && endMatch;
  });

  return (
    <Layout title="Data Logs">
      <div style={{ padding: "10px" }}>
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <div>
            <label style={{ marginRight: "10px", fontWeight: "bold" }}>
              Filter by Sensor:
            </label>
            <select
              value={selectedSensor}
              onChange={(e) => setSelectedSensor(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            >
              <option value="All">All</option>
              {uniqueSensors.map((sensor) => (
                <option key={sensor} value={sensor}>
                  {sensor}
                </option>
              ))}
            </select>
          </div>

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

        <p style={{ marginBottom: "15px", fontWeight: "bold" }}>
          Total records shown: {filteredData.length}
        </p>

        <div
          style={{
            overflowX: "auto",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "1100px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#2f5d31", color: "white" }}>
                <th style={thStyle}>Farm ID</th>
                <th style={thStyle}>Crop Type</th>
                <th style={thStyle}>Soil Moisture %</th>
                <th style={thStyle}>Soil pH</th>
                <th style={thStyle}>Temperature °C</th>
                <th style={thStyle}>Rainfall mm</th>
                <th style={thStyle}>Humidity %</th>
                <th style={thStyle}>Sunlight Hours</th>
                <th style={thStyle}>Irrigation Type</th>
                <th style={thStyle}>Harvest Date</th>
                <th style={thStyle}>Sensor ID</th>
                <th style={thStyle}>CO₂ ppm</th>
                <th style={thStyle}>Lux</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.slice(0, 50).map((row, index) => (
                <tr key={index}>
                  <td style={tdStyle}>{row.farm_id}</td>
                  <td style={tdStyle}>{row.crop_type}</td>
                  <td style={tdStyle}>{row["soil_moisture_%"]}</td>
                  <td style={tdStyle}>{row.soil_pH}</td>
                  <td style={tdStyle}>{row.temperature_C}</td>
                  <td style={tdStyle}>{row.rainfall_mm}</td>
                  <td style={tdStyle}>{row["humidity_%"]}</td>
                  <td style={tdStyle}>{row.sunlight_hours}</td>
                  <td style={tdStyle}>{row.irrigation_type}</td>
                  <td style={tdStyle}>{row.harvest_date}</td>
                  <td style={tdStyle}>{row.sensor_id}</td>
                  <td style={tdStyle}>{row["Greenhouse_CO2_ppm"]}</td>
                  <td style={tdStyle}>{row["Greenhouse_Illuminance_lux"]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

const thStyle = {
  padding: "12px",
  textAlign: "left",
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #ddd",
};

export default DataLogs;