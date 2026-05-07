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

function IrrigationChart({ data }) {
  const irrigationCounts = {};

  data.forEach((row) => {
    const type = row.irrigation_type;
    if (type) {
      irrigationCounts[type] = (irrigationCounts[type] || 0) + 1;
    }
  });

  const chartData = {
    labels: Object.keys(irrigationCounts),
    datasets: [
      {
        label: "Irrigation Type Usage",
        data: Object.values(irrigationCounts),
        backgroundColor: "teal",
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
        text: "Irrigation Type Distribution",
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}

export default IrrigationChart;