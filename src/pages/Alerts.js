import { useEffect, useState } from "react";
import Papa from "papaparse";
import Layout from "../components/Layout";
import dataFile from "../data/final_dataset_balanced_lux.csv";

function Alerts() {
  const [data, setData] = useState([]);
  const [selectedLevel, setSelectedLevel] = useState("All");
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

  const alerts = data.flatMap((row, index) => {
    const rowAlerts = [];

    const temperature = Number(row.temperature_C);
    const humidity = Number(row["humidity_%"]);
    const soilMoisture = Number(row["soil_moisture_%"]);
    const light = Number(row["Greenhouse_Illuminance_lux"]);
    const co2 = Number(row["Greenhouse_CO2_ppm"]);
    const rowDate = row.harvest_date;

    if (soilMoisture < 30) {
      rowAlerts.push({
        id: `${index}-soil`,
        level: "Critical",
        sensor: "Soil Moisture",
        message: `Soil moisture critically low (${soilMoisture}%)`,
        action: "Irrigation needed immediately",
        date: rowDate,
      });
    } else if (soilMoisture < 40) {
      rowAlerts.push({
        id: `${index}-soil-warning`,
        level: "Warning",
        sensor: "Soil Moisture",
        message: `Soil moisture low (${soilMoisture}%)`,
        action: "Check irrigation soon",
        date: rowDate,
      });
    }

    if (temperature > 30) {
      rowAlerts.push({
        id: `${index}-temp`,
        level: "Warning",
        sensor: "Temperature",
        message: `Temperature above threshold (${temperature}°C)`,
        action: "Cooling or ventilation may be needed",
        date: rowDate,
      });
    }

    if (temperature > 30 && humidity < 50) {
      rowAlerts.push({
        id: `${index}-stress`,
        level: "Critical",
        sensor: "Climate",
        message: "High temperature + low humidity detected",
        action: "Possible plant stress condition",
        date: rowDate,
      });
    }

    if (light < 200) {
      rowAlerts.push({
        id: `${index}-light`,
        level: "Info",
        sensor: "Light",
        message: `Light intensity low (${light} lux)`,
        action: "Photosynthesis may reduce",
        date: rowDate,
      });
    }

    if (co2 > 1000) {
      rowAlerts.push({
        id: `${index}-co2`,
        level: "Warning",
        sensor: "Air Quality",
        message: `CO₂ level high (${co2} ppm)`,
        action: "Check greenhouse ventilation",
        date: rowDate,
      });
    }

    return rowAlerts;
  });

  const filteredAlerts = alerts.filter((alert) => {
    const levelMatch =
      selectedLevel === "All" || alert.level === selectedLevel;

    const alertDate = alert.date || "";
    const startMatch = !startDate || alertDate >= startDate;
    const endMatch = !endDate || alertDate <= endDate;

    return levelMatch && startMatch && endMatch;
  });

  const getCardStyle = (level) => {
    if (level === "Critical") {
      return {
        backgroundColor: "#ffe5e5",
        borderLeft: "8px solid #e53935",
      };
    }

    if (level === "Warning") {
      return {
        backgroundColor: "#fff4d6",
        borderLeft: "8px solid #f4b400",
      };
    }

    return {
      backgroundColor: "#e7f1ff",
      borderLeft: "8px solid #4285f4",
    };
  };

  return (
    <Layout title="Active Alerts">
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
              Filter by Alert Level:
            </label>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            >
              <option value="All">All</option>
              <option value="Critical">Critical</option>
              <option value="Warning">Warning</option>
              <option value="Info">Info</option>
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

        <div style={{ display: "grid", gap: "15px" }}>
          {filteredAlerts.length > 0 ? (
            filteredAlerts.slice(0, 20).map((alert) => (
              <div
                key={alert.id}
                style={{
                  ...getCardStyle(alert.level),
                  padding: "15px",
                  borderRadius: "10px",
                  boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <h3 style={{ margin: "0 0 8px 0" }}>{alert.message}</h3>

                <p style={{ margin: "4px 0" }}>
                  <strong>Level:</strong> {alert.level}
                </p>

                <p style={{ margin: "4px 0" }}>
                  <strong>Sensor:</strong> {alert.sensor}
                </p>

                <p style={{ margin: "4px 0" }}>
                  <strong>Date:</strong> {alert.date || "N/A"}
                </p>

                <p style={{ margin: "4px 0" }}>
                  <strong>Recommended Action:</strong> {alert.action}
                </p>
              </div>
            ))
          ) : (
            <p>No alerts found for this selection.</p>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default Alerts;