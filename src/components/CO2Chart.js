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

function CO2Chart({ data }) {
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
        label: "Gas Level (ppm)",
        data: filteredData.map((row) => Number(row.gas_ppm || 0)),
        borderColor: "purple",
        backgroundColor: "rgba(128, 0, 128, 0.2)",
        fill: true,
        tension: 0.3,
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
        text: "Gas Level Trend",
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
          text: "Gas Level (ppm)",
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="chart-box">
      <div className="chart-header">
        <h3>CO₂ / Gas Levels</h3>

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

export default CO2Chart;