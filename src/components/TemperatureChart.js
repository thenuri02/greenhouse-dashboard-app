import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function TemperatureChart({ data }) {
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
        label: "Temperature (°C)",
        data: filteredData.map((row) => Number(row.temperature_C)),
        borderColor: "#6d4c41",
        backgroundColor: "#6d4c41",
        yAxisID: "y",
        tension: 0.3,
      },
      {
        label: "Humidity (%)",
        data: filteredData.map((row) => Number(row["humidity_%"])),
        borderColor: "#fbc02d",
        backgroundColor: "#fbc02d",
        yAxisID: "y1",
        tension: 0.3,
      },
      {
        label: "Optimal",
        data: labels.map(() => 28),
        borderWidth: 0,
        pointRadius: 0,
        fill: "origin",
        backgroundColor: "rgba(76, 175, 80, 0.15)",
        yAxisID: "y",
      },
      {
        label: "Warning",
        data: labels.map(() => 32),
        borderWidth: 0,
        pointRadius: 0,
        fill: "-1",
        backgroundColor: "rgba(255, 193, 7, 0.15)",
        yAxisID: "y",
      },
      {
        label: "Danger",
        data: labels.map(() => 40),
        borderWidth: 0,
        pointRadius: 0,
        fill: "-1",
        backgroundColor: "rgba(244, 67, 54, 0.15)",
        yAxisID: "y",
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
        text: "Temperature & Humidity",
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
        min: 20,
        max: 40,
        position: "left",
        title: {
          display: true,
          text: "Temperature (°C)",
        },
      },
      y1: {
        position: "right",
        min: 40,
        max: 100,
        title: {
          display: true,
          text: "Humidity (%)",
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  return (
    <div className="chart-box">
      <div className="chart-header">
        <h3>Temperature & Humidity</h3>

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
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}

export default TemperatureChart;