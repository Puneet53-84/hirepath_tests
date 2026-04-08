export default function MockInterview() {
  const interviews = [
    {
      title: "HR Interview",
      desc: "Communication & personality based questions",
    },
    {
      title: "Technical Interview",
      desc: "Coding & DSA based interview simulation",
    },
  ];

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
          Mock Interviews
        </h1>
        <p className="text-slate-500 mt-2">
          Prepare with AI-powered interview simulations
        </p>
      </div>

      {/* INTERVIEW CARDS */}
      <div className="grid md:grid-cols-2 gap-8">
        {interviews.map((interview, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-slate-800">
              {interview.title}
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              {interview.desc}
            </p>
          </div>
        ))}
      </div>

      {/* START BUTTON */}
      <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-semibold transition shadow-sm hover:shadow-md">
        Start Interview
      </button>
    </div>
  );
}