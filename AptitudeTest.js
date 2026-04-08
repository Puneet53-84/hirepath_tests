export default function AptitudeTest() {
  const sections = [
    "Quantitative Aptitude",
    "Logical Reasoning",
    "Verbal Ability",
    "Data Interpretation",
  ];

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
          Aptitude Tests
        </h1>
        <p className="text-slate-500 mt-2">
          Practice and improve your analytical skills
        </p>
      </div>

      {/* SECTION CARDS */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {sections.map((item, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <h2 className="text-lg font-semibold text-slate-800">
              {item}
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Start practice questions
            </p>

            <button className="mt-5 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
              Start
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}