import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function HumidityChart({ data }) {
  const chartData = {
    labels: data.map((_, index) => index + 1),
    datasets: [
      {
        label: "Humidity",
        data: data.map((row) => Number(row["humidity_%"])),
        borderColor: "blue",
        backgroundColor: "blue",
        fill: false,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Humidity Trend (Last 5 Minutes)",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Recent Readings (every 15 seconds – last 5 minutes)",
        },
      },
      y: {
        title: {
          display: true,
          text: "Humidity (%)",
        },
        beginAtZero: true,
      },
    },
  };

  return <Line data={chartData} options={options} />;
}

export default HumidityChart;