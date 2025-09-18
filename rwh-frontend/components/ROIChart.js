import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ROIChart({ result }) {
  const data = {
    labels: ["CapEx", "Annual Savings", "20yr Profit"],
    datasets: [
      {
        label: "₹ Value",
        data: [result.capex, result.annual_savings, result.profit_20yr],
        backgroundColor: ["#f87171", "#34d399", "#60a5fa"],
      },
    ],
  };

  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
      <Bar data={data} />
    </div>
  );
}
