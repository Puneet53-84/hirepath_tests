export default function DSATest() {
  const topics = [
    "Arrays",
    "Linked List",
    "Stacks & Queues",
    "Trees",
    "Graphs",
    "Dynamic Programming",
  ];

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
          DSA Practice
        </h1>
        <p className="text-slate-500 mt-2">
          Strengthen your coding and problem-solving skills
        </p>
      </div>

      {/* TOPIC CARDS */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {topics.map((topic, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <h2 className="text-lg font-semibold text-slate-800">
              {topic}
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Practice coding problems
            </p>

            <button className="mt-5 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
              Practice
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}