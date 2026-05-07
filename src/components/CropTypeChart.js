import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

function CropTypeChart({ data }) {
  const tomatoCount = data.filter(
    (row) => row.crop_type?.toLowerCase() === "tomato"
  ).length;

  const chiliCount = data.filter(
    (row) => row.crop_type?.toLowerCase() === "chili"
  ).length;

  const chartData = {
    labels: ["Tomato", "Chili"],
    datasets: [
      {
        label: "Crop Type Distribution",
        data: [tomatoCount, chiliCount],
        backgroundColor: ["red", "green"],
        borderWidth: 1,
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
        text: "Crop Type Distribution",
      },
    },
  };

  return <Pie data={chartData} options={options} />;
}

export default CropTypeChart;