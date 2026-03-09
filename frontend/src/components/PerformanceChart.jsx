import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js"

import { Bar } from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function PerformanceChart() {

  const data = {
    labels: ["Algebra", "Calculus", "Probability"],
    datasets: [
      {
        label: "Score",
        data: [80, 70, 40],
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  }

  return (
    <div className="bg-white p-6 shadow rounded">

      <h2 className="text-xl font-bold mb-4">
        Performance Analytics
      </h2>

      <Bar data={data} />

    </div>
  )
}

export default PerformanceChart