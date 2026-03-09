import PerformanceChart from "../components/PerformanceChart"

function Dashboard() {

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Student Learning Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-4">

        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-xl font-semibold">Focus Score</h2>
          <p className="text-3xl text-blue-500">78</p>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-xl font-semibold">Weak Topic</h2>
          <p>Probability</p>
        </div>

        <div className="bg-white shadow p-4 rounded">
          <h2 className="text-xl font-semibold">Study Time</h2>
          <p>2h 30m</p>
        </div>

      </div>

      <div className="mt-10">
        <PerformanceChart />
      </div>

    </div>
  )
}

export default Dashboard