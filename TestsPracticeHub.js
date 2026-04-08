import { useNavigate } from "react-router-dom";
import {
  ClipboardCheck,
  Code2,
  Brain,
  BarChart3,
  Search,
} from "lucide-react";

export default function TestsPracticeHub() {
  const navigate = useNavigate();

  const tests = [
    {
      title: "Aptitude Tests",
      icon: <ClipboardCheck className="text-teal-600" />,
      route: "/aptitude",
      desc: "Quant, Logical Reasoning, Verbal Ability",
      btn: "Start Test",
    },
    {
      title: "Coding Practice",
      icon: <Code2 className="text-teal-600" />,
      route: "/dsa",
      desc: "DSA, Coding Challenges, MCQs",
      btn: "Practice Now",
    },
    {
      title: "Mock Interviews",
      icon: <Brain className="text-teal-600" />,
      route: "/mock-interview",
      desc: "Technical + HR Interview Simulation",
      btn: "Schedule Mock",
    },
  ];

  return (
    <div className="space-y-10">

      {/* ================= HEADER ================= */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
            Tests & Practice Hub
          </h1>
          <p className="text-slate-500 mt-2">
            Improve your skills with structured tests & AI guidance
          </p>
        </div>

        <div className="flex items-center border border-slate-200 px-4 py-2 rounded-xl bg-slate-50">
          <Search size={18} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search tests..."
            className="ml-2 bg-transparent outline-none text-sm text-slate-700 placeholder-slate-400"
          />
        </div>
      </div>

      {/* ================= TEST CARDS ================= */}
      <div className="grid md:grid-cols-3 gap-8">
        {tests.map((test, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-teal-100 rounded-xl mb-5">
              {test.icon}
            </div>

            <h2 className="font-semibold text-lg text-slate-800">
              {test.title}
            </h2>

            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {test.desc}
            </p>

            <button
              onClick={() => navigate(test.route)}
              className="mt-5 bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition"
            >
              {test.btn}
            </button>
          </div>
        ))}
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Performance Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 className="font-semibold text-lg mb-5 flex items-center gap-2 text-slate-800">
            <BarChart3 className="text-teal-600" />
            Recent Test Performance
          </h2>

          <div className="space-y-4 text-sm">
            <PerformanceItem label="Aptitude" value="82%" />
            <PerformanceItem label="DSA" value="68%" />
            <PerformanceItem label="Mock Interview" value="75%" />
          </div>
        </div>

        {/* AI Recommendation Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col">
          <h2 className="font-semibold text-lg mb-3 text-slate-800">
            AI Practice Recommendation
          </h2>

          <p className="text-sm text-slate-600 flex-1">
            Based on your recent performance, focus more on DSA problem-solving
            and technical mock interviews to improve your placement readiness.
          </p>

          <button className="mt-5 bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition">
            View Suggested Plan
          </button>
        </div>

      </div>
    </div>
  );
}


/* ================= COMPONENT ================= */

function PerformanceItem({ label, value }) {
  return (
    <div className="flex justify-between items-center bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl">
      <span className="text-slate-600">{label}</span>
      <span className="font-semibold text-teal-600">{value}</span>
    </div>
  );
}