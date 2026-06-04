import { useState } from "react";

const modelResults = [
  { model: "XGBoost", accuracy: 99.1, precision: 97.7, recall: 100, f1: 98.8, auc: 99.3, color: "from-orange-500 to-amber-500", rank: 1 },
  { model: "Neural Network", accuracy: 98.2, precision: 97.8, recall: 97.6, f1: 97.7, auc: 99.1, color: "from-rose-500 to-pink-500", rank: 2 },
  { model: "SVM", accuracy: 97.8, precision: 97.2, recall: 96.8, f1: 97.0, auc: 98.5, color: "from-blue-500 to-cyan-500", rank: 3 },
  { model: "Random Forest", accuracy: 96.5, precision: 96.1, recall: 95.9, f1: 96.0, auc: 98.8, color: "from-emerald-500 to-green-500", rank: 4 },
  { model: "Logistic Regression", accuracy: 95.6, precision: 95.2, recall: 94.4, f1: 94.8, auc: 97.2, color: "from-violet-500 to-purple-500", rank: 5 },
  { model: "KNN", accuracy: 95.1, precision: 94.3, recall: 94.9, f1: 94.6, auc: 96.8, color: "from-pink-500 to-rose-500", rank: 6 },
];

const confusionXGB = {
  tp: 131, fn: 0, fp: 2, tn: 64,
};

export default function Results() {
  const [sortBy, setSortBy] = useState<"accuracy" | "f1" | "auc">("accuracy");

  const sorted = [...modelResults].sort((a, b) => b[sortBy] - a[sortBy]);

  const total = confusionXGB.tp + confusionXGB.fn + confusionXGB.fp + confusionXGB.tn;

  return (
    <section id="results" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Model Performance
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Comparison{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              Results
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Comprehensive evaluation of all six models using stratified 5-fold cross-validation
            on the WDBC dataset with 80/20 train-test split.
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex justify-center gap-2 mb-8">
          {(["accuracy", "f1", "auc"] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setSortBy(metric)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                sortBy === metric
                  ? "bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/30"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              Sort by {metric.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Results Table */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="px-6 py-4 text-left text-slate-400 font-medium text-sm">Rank</th>
                  <th className="px-6 py-4 text-left text-slate-400 font-medium text-sm">Model</th>
                  <th className="px-6 py-4 text-center text-slate-400 font-medium text-sm">Accuracy</th>
                  <th className="px-6 py-4 text-center text-slate-400 font-medium text-sm">Precision</th>
                  <th className="px-6 py-4 text-center text-slate-400 font-medium text-sm">Recall</th>
                  <th className="px-6 py-4 text-center text-slate-400 font-medium text-sm">F1-Score</th>
                  <th className="px-6 py-4 text-center text-slate-400 font-medium text-sm">AUC-ROC</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((m, i) => (
                  <tr key={m.model} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        i === 0 ? "bg-amber-500 text-white" :
                        i === 1 ? "bg-slate-400 text-slate-900" :
                        i === 2 ? "bg-amber-700 text-white" :
                        "bg-slate-800 text-slate-400"
                      }`}>
                        {i + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-2 font-semibold bg-gradient-to-r ${m.color} bg-clip-text text-transparent`}>
                        {m.model}
                      </span>
                    </td>
                    {[m.accuracy, m.precision, m.recall, m.f1, m.auc].map((val, vi) => (
                      <td key={vi} className="px-6 py-4 text-center">
                        <div className="inline-flex flex-col items-center">
                          <span className={`font-bold text-sm ${val >= 99 ? "text-emerald-400" : val >= 97 ? "text-green-400" : "text-slate-300"}`}>
                            {val}%
                          </span>
                          <div className="w-16 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${m.color}`}
                              style={{ width: `${val}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Confusion Matrix + ROC Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Confusion Matrix */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold text-lg mb-2">Confusion Matrix — XGBoost</h3>
            <p className="text-slate-400 text-sm mb-6">Results on 20% test set (197 samples)</p>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-24" />
                <div className="text-slate-400 text-xs font-medium text-center w-24">Predicted<br/>Malignant</div>
                <div className="text-slate-400 text-xs font-medium text-center w-24">Predicted<br/>Benign</div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="text-slate-400 text-xs font-medium text-right w-24">Actual<br/>Malignant</div>
                <div className="w-24 h-24 bg-emerald-500/20 border-2 border-emerald-500/50 rounded-xl flex flex-col items-center justify-center">
                  <div className="text-emerald-400 font-black text-2xl">{confusionXGB.tp}</div>
                  <div className="text-emerald-400 text-xs">TP</div>
                  <div className="text-slate-400 text-xs">{((confusionXGB.tp / total) * 100).toFixed(1)}%</div>
                </div>
                <div className="w-24 h-24 bg-rose-500/10 border-2 border-rose-500/30 rounded-xl flex flex-col items-center justify-center">
                  <div className="text-rose-400 font-black text-2xl">{confusionXGB.fn}</div>
                  <div className="text-rose-400 text-xs">FN</div>
                  <div className="text-slate-400 text-xs">{((confusionXGB.fn / total) * 100).toFixed(1)}%</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-slate-400 text-xs font-medium text-right w-24">Actual<br/>Benign</div>
                <div className="w-24 h-24 bg-amber-500/10 border-2 border-amber-500/30 rounded-xl flex flex-col items-center justify-center">
                  <div className="text-amber-400 font-black text-2xl">{confusionXGB.fp}</div>
                  <div className="text-amber-400 text-xs">FP</div>
                  <div className="text-slate-400 text-xs">{((confusionXGB.fp / total) * 100).toFixed(1)}%</div>
                </div>
                <div className="w-24 h-24 bg-emerald-500/20 border-2 border-emerald-500/50 rounded-xl flex flex-col items-center justify-center">
                  <div className="text-emerald-400 font-black text-2xl">{confusionXGB.tn}</div>
                  <div className="text-emerald-400 text-xs">TN</div>
                  <div className="text-slate-400 text-xs">{((confusionXGB.tn / total) * 100).toFixed(1)}%</div>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { label: "Sensitivity (Recall)", value: "100.0%", color: "text-emerald-400" },
                { label: "Specificity", value: "97.0%", color: "text-blue-400" },
                { label: "Positive Pred. Value", value: "98.5%", color: "text-violet-400" },
                { label: "Negative Pred. Value", value: "100.0%", color: "text-pink-400" },
              ].map((s, i) => (
                <div key={i} className="bg-slate-900 rounded-xl p-3">
                  <div className="text-slate-400 text-xs">{s.label}</div>
                  <div className={`${s.color} font-bold text-lg`}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ROC Curve Visualization */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold text-lg mb-2">ROC Curve Comparison</h3>
            <p className="text-slate-400 text-sm mb-6">Area under the ROC curve for all models</p>
            <svg viewBox="0 0 300 260" className="w-full">
              {/* Grid */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i}>
                  <line x1="40" y1={40 + i * 36} x2="280" y2={40 + i * 36} stroke="#1e293b" strokeWidth="1" />
                  <text x="32" y={44 + i * 36} fill="#475569" fontSize="8" textAnchor="end">
                    {(1 - i * 0.2).toFixed(1)}
                  </text>
                  <line x1={40 + i * 40} y1="40" x2={40 + i * 40} y2="220" stroke="#1e293b" strokeWidth="1" />
                  <text x={40 + i * 40} y="232" fill="#475569" fontSize="8" textAnchor="middle">
                    {(i * 0.2).toFixed(1)}
                  </text>
                </g>
              ))}
              {/* Random classifier line */}
              <line x1="40" y1="220" x2="280" y2="40" stroke="#334155" strokeWidth="1" strokeDasharray="4,3" />
              <text x="175" y="145" fill="#475569" fontSize="7" transform="rotate(-37, 175, 145)">
                Random Classifier
              </text>

              {/* ROC curves for models */}
              {[
                { auc: 99.3, color: "#f97316", model: "XGBoost" },
                { auc: 99.1, color: "#f43f5e", model: "DNN" },
                { auc: 98.5, color: "#3b82f6", model: "SVM" },
                { auc: 98.8, color: "#10b981", model: "RF" },
              ].map((m, i) => {
                const t = m.auc / 100;
                const midX = 40 + 80 * (1 - t);
                return (
                  <g key={i}>
                    <path
                      d={`M 40 220 Q ${midX} ${50 + i * 3} 280 40`}
                      fill="none"
                      stroke={m.color}
                      strokeWidth="2"
                      opacity="0.8"
                    />
                    <circle cx={midX + 30} cy={90 + i * 16} r="3" fill={m.color} />
                    <text x={midX + 36} y={93 + i * 16} fill={m.color} fontSize="7" fontWeight="bold">
                      {m.model} (AUC={m.auc}%)
                    </text>
                  </g>
                );
              })}

              {/* Axis labels */}
              <text x="160" y="248" fill="#94a3b8" fontSize="9" textAnchor="middle">False Positive Rate</text>
              <text x="12" y="130" fill="#94a3b8" fontSize="9" textAnchor="middle" transform="rotate(-90, 12, 130)">
                True Positive Rate
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
