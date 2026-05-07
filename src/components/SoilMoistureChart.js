import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Convert RAW → %
const convertToPercent = (raw) => {
  const max = 4095;
  const percent = 100 - (raw / max) * 100;
  return Math.max(0, Math.min(100, percent));
};

function SoilMoistureChart({ data }) {
  const [timeRange, setTimeRange] = useState("5min");

  const sortedData = [...data].sort(
    (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
  );

  let recordCount = 20;

  if (timeRange === "30min") {
    recordCount = 120;
  } else if (timeRange === "1hour") {
    recordCount = 240;
  }

  const filteredData = sortedData.slice(-recordCount);

  const labels = filteredData.map((row) => {
    const time = new Date(row.timestamp);
    return time.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  });

  const chartData = {
    labels,
    datasets: [
      {
        label: "Soil Moisture (%)",
        data: filteredData.map((row) =>
          convertToPercent(Number(row.soil_moisture_raw || 0))
        ),
        backgroundColor: "green",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Soil Moisture Trend",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Time",
        },
      },
      y: {
        title: {
          display: true,
          text: "Soil Moisture (%)",
        },
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return (
    <div className="chart-box">
      <div className="chart-header">
        <h3>Soil Moisture</h3>

        <select
          className="chart-filter"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
        >
          <option value="5min">Drill down: Last 5 min</option>
          <option value="30min">Last 30 min</option>
          <option value="1hour">Drill up: Last 1 hour</option>
        </select>
      </div>

      <div style={{ height: "360px" }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}

export default SoilMoistureChart;