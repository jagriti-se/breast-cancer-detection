export default function Overview() {
  const facts = [
    {
      icon: "🎗️",
      title: "Global Impact",
      desc: "Breast cancer is the most common cancer worldwide, accounting for 12.5% of all new annual cancer cases globally.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: "⏱️",
      title: "Early Detection",
      desc: "Early-stage detection increases 5-year survival rate to over 99%, compared to ~28% for late-stage diagnosis.",
      color: "from-violet-500 to-purple-500",
    },
    {
      icon: "🤖",
      title: "ML Advantage",
      desc: "ML models can analyze thousands of cellular features simultaneously, detecting subtle patterns invisible to the human eye.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "📊",
      title: "Data-Driven",
      desc: "Using the Wisconsin Breast Cancer Dataset with 569 samples and 30 computed features from digitized FNA images.",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const timeline = [
    { year: "1994", event: "Wisconsin Breast Cancer Dataset (WDBC) published by Dr. Wolberg" },
    { year: "2000s", event: "First SVM-based classifiers achieve ~97% accuracy on WDBC" },
    { year: "2012", event: "Deep learning revolution — CNNs applied to medical imaging" },
    { year: "2017", event: "FDA approves first AI-assisted mammography analysis system" },
    { year: "2020", event: "Ensemble methods (XGBoost, RF) reach 98–99% accuracy on WDBC" },
    { year: "2024", event: "Multimodal AI systems combine imaging + genomic data for diagnosis" },
  ];

  return (
    <section id="overview" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            The Problem & Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Why ML for{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              Cancer Detection?
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Machine learning transforms breast cancer diagnostics by providing faster, more
            consistent, and highly accurate tumor classification.
          </p>
        </div>

        {/* Fact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {facts.map((f, i) => (
            <div
              key={i}
              className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-pink-500/40 transition-all hover:-translate-y-1"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}
              >
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Image + Text Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-black text-white mb-4">
              How AI Analyzes{" "}
              <span className="text-pink-400">Medical Images</span>
            </h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Machine learning models analyze Fine Needle Aspiration (FNA) biopsy images to extract
              30 numerical features from cell nuclei — including radius, texture, perimeter, area,
              smoothness, compactness, concavity, and more.
            </p>
            <ul className="space-y-3">
              {[
                "Extracts cell morphology features automatically",
                "Classifies tumors as Malignant (M) or Benign (B)",
                "Provides probability scores for each prediction",
                "Reduces human bias in diagnostic decisions",
                "Processes results in milliseconds",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-pink-400" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img
              src="/images/mammogram-ai.jpg"
              alt="AI analyzing mammogram"
              className="rounded-2xl w-full object-cover shadow-2xl shadow-pink-500/10"
            />
            <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-pink-500/30 rounded-xl p-4 shadow-xl">
              <div className="text-pink-400 font-bold text-sm mb-1">Live Detection</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white text-xs">Malignant: 3.2% confidence</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white text-xs">Benign: 96.8% confidence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            Evolution of ML in Breast Cancer Detection
          </h3>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pink-500/50 to-transparent" />
            <div className="space-y-8">
              {timeline.map((t, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-6 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 inline-block hover:border-pink-500/30 transition-all">
                      <div className="text-pink-400 font-bold text-sm mb-1">{t.year}</div>
                      <div className="text-slate-300 text-sm">{t.event}</div>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-pink-500 rounded-full border-4 border-slate-950 flex-shrink-0 relative z-10 shadow-lg shadow-pink-500/50" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
