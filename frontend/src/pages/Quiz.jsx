function Quiz() {

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Quiz
      </h1>

      <div className="bg-white p-4 shadow rounded">

        <p className="mb-3">
          What is the probability of getting head in a coin toss?
        </p>

        <button className="block bg-blue-500 text-white p-2 mb-2 rounded">
          1/2
        </button>

        <button className="block bg-blue-500 text-white p-2 mb-2 rounded">
          1/3
        </button>

        <button className="block bg-blue-500 text-white p-2 mb-2 rounded">
          1/4
        </button>

      </div>

    </div>
  )
}

export default Quiz