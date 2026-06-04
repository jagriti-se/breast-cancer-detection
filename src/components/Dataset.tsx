export default function Dataset() {
  const features = [
    { name: "Radius", desc: "Mean of distances from center to perimeter points", importance: 92 },
    { name: "Texture", desc: "Standard deviation of gray-scale values", importance: 78 },
    { name: "Perimeter", desc: "Length of the nucleus perimeter", importance: 90 },
    { name: "Area", desc: "Area of the cell nucleus", importance: 88 },
    { name: "Smoothness", desc: "Local variation in radius lengths", importance: 65 },
    { name: "Compactness", desc: "Perimeter² / area - 1.0", importance: 75 },
    { name: "Concavity", desc: "Severity of concave portions of contour", importance: 95 },
    { name: "Concave Points", desc: "Number of concave portions of contour", importance: 97 },
    { name: "Symmetry", desc: "Symmetry of the cell nucleus", importance: 58 },
    { name: "Fractal Dimension", desc: "Coastline approximation - 1", importance: 52 },
  ];

  const distribution = [
    { label: "Benign (B)", count: 357, pct: 62.7, color: "bg-emerald-500" },
    { label: "Malignant (M)", count: 212, pct: 37.3, color: "bg-rose-500" },
  ];

  return (
    <section id="dataset" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Wisconsin Breast Cancer Dataset
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Dataset &{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              Feature Analysis
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The WDBC dataset contains features computed from digitized images of Fine Needle
            Aspiration (FNA) of breast masses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Dataset Stats */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold text-lg mb-6">Dataset Overview</h3>
            <div className="space-y-5">
              {[
                { label: "Total Samples", value: "569", icon: "📋" },
                { label: "Features", value: "30", icon: "🔢" },
                { label: "Classes", value: "2 (M/B)", icon: "🏷️" },
                { label: "Missing Values", value: "None", icon: "✅" },
                { label: "Source", value: "UCI ML Repository", icon: "🌐" },
                { label: "Year Published", value: "1994", icon: "📅" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <span>{s.icon}</span>
                    {s.label}
                  </div>
                  <span className="text-white font-semibold text-sm">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Class Distribution */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <h4 className="text-white font-semibold mb-4">Class Distribution</h4>
              {distribution.map((d, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{d.label}</span>
                    <span className="text-slate-300">{d.count} ({d.pct}%)</span>
                  </div>
                  <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${d.color} rounded-full`}
                      style={{ width: `${d.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Importance */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold text-lg mb-6">Top Feature Importance (Random Forest)</h3>
            <div className="space-y-4">
              {features
                .sort((a, b) => b.importance - a.importance)
                .map((f, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <span className="text-white font-semibold text-sm">{f.name}</span>
                        <span className="text-slate-500 text-xs ml-2">— {f.desc}</span>
                      </div>
                      <span className="text-pink-400 font-bold text-sm ml-2 flex-shrink-0">{f.importance}%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-700"
                        style={{ width: `${f.importance}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Sample Data Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800">
            <h3 className="text-white font-bold text-lg">Sample Dataset Preview</h3>
            <p className="text-slate-400 text-sm mt-1">Each row represents one patient biopsy sample</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  {["ID", "Radius (mean)", "Texture (mean)", "Perimeter (mean)", "Area (mean)", "Concavity (mean)", "Diagnosis"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-slate-400 font-medium whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["842302", "17.99", "10.38", "122.80", "1001.0", "0.3001", "M"],
                  ["842517", "20.57", "17.77", "132.90", "1326.0", "0.1980", "M"],
                  ["84300903", "19.69", "21.25", "130.00", "1203.0", "0.2400", "M"],
                  ["84348301", "11.42", "20.38", "77.58", "386.1", "0.0566", "B"],
                  ["84358402", "20.29", "14.34", "135.10", "1297.0", "0.1980", "M"],
                  ["843786", "12.45", "15.70", "82.57", "477.1", "0.0280", "B"],
                  ["844359", "18.25", "19.98", "119.60", "1040.0", "0.1780", "M"],
                  ["84458202", "13.71", "20.83", "90.20", "577.9", "0.0752", "B"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 ${j === 6 ? (cell === "M" ? "text-rose-400 font-bold" : "text-emerald-400 font-bold") : "text-slate-300"}`}>
                        {j === 6 && (
                          <span className={`px-2 py-0.5 rounded-full text-xs ${cell === "M" ? "bg-rose-500/20 text-rose-400" : "bg-emerald-500/20 text-emerald-400"}`}>
                            {cell === "M" ? "🔴 Malignant" : "🟢 Benign"}
                          </span>
                        )}
                        {j !== 6 && cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
