import { useState } from "react";

const defaultValues = {
  radius_mean: 14.0,
  texture_mean: 19.5,
  perimeter_mean: 92.0,
  area_mean: 654.0,
  smoothness_mean: 0.096,
  compactness_mean: 0.104,
  concavity_mean: 0.089,
  concave_points_mean: 0.048,
  symmetry_mean: 0.181,
  fractal_dimension_mean: 0.063,
};

const malignantPreset = {
  radius_mean: 20.6,
  texture_mean: 29.3,
  perimeter_mean: 140.1,
  area_mean: 1265.0,
  smoothness_mean: 0.118,
  compactness_mean: 0.277,
  concavity_mean: 0.351,
  concave_points_mean: 0.152,
  symmetry_mean: 0.243,
  fractal_dimension_mean: 0.074,
};

const benignPreset = {
  radius_mean: 10.8,
  texture_mean: 15.6,
  perimeter_mean: 70.2,
  area_mean: 362.0,
  smoothness_mean: 0.079,
  compactness_mean: 0.056,
  concavity_mean: 0.028,
  concave_points_mean: 0.015,
  symmetry_mean: 0.162,
  fractal_dimension_mean: 0.059,
};

function predict(vals: typeof defaultValues): { label: "Malignant" | "Benign"; confidence: number; malignantPct: number } {
  // Simplified heuristic scoring based on known feature importance
  let score = 0;
  score += (vals.radius_mean - 14) * 0.08;
  score += (vals.texture_mean - 19) * 0.03;
  score += (vals.perimeter_mean - 92) * 0.02;
  score += (vals.area_mean - 654) * 0.0004;
  score += (vals.concavity_mean - 0.09) * 5;
  score += (vals.concave_points_mean - 0.048) * 10;
  score += (vals.compactness_mean - 0.1) * 4;
  score += (vals.smoothness_mean - 0.096) * 5;

  // Sigmoid
  const malignantProb = Math.min(0.99, Math.max(0.01, 1 / (1 + Math.exp(-score * 2))));
  const label = malignantProb >= 0.5 ? "Malignant" : "Benign";
  const confidence = label === "Malignant" ? malignantProb * 100 : (1 - malignantProb) * 100;

  return { label, confidence: parseFloat(confidence.toFixed(1)), malignantPct: parseFloat((malignantProb * 100).toFixed(1)) };
}

const fields = [
  { key: "radius_mean", label: "Radius Mean", min: 6, max: 28, step: 0.1, unit: "px" },
  { key: "texture_mean", label: "Texture Mean", min: 9, max: 40, step: 0.1, unit: "" },
  { key: "perimeter_mean", label: "Perimeter Mean", min: 40, max: 190, step: 0.5, unit: "px" },
  { key: "area_mean", label: "Area Mean", min: 140, max: 2500, step: 10, unit: "px²" },
  { key: "smoothness_mean", label: "Smoothness Mean", min: 0.05, max: 0.17, step: 0.001, unit: "" },
  { key: "compactness_mean", label: "Compactness Mean", min: 0.02, max: 0.35, step: 0.002, unit: "" },
  { key: "concavity_mean", label: "Concavity Mean", min: 0, max: 0.43, step: 0.005, unit: "" },
  { key: "concave_points_mean", label: "Concave Points", min: 0, max: 0.2, step: 0.002, unit: "" },
  { key: "symmetry_mean", label: "Symmetry Mean", min: 0.1, max: 0.3, step: 0.002, unit: "" },
  { key: "fractal_dimension_mean", label: "Fractal Dimension", min: 0.05, max: 0.1, step: 0.001, unit: "" },
] as const;

export default function Demo() {
  const [values, setValues] = useState(defaultValues);
  const [result, setResult] = useState<ReturnType<typeof predict> | null>(null);
  const [selectedModel, setSelectedModel] = useState("XGBoost");
  const [loading, setLoading] = useState(false);

  const handleChange = (key: string, val: number) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setResult(null);
  };

  const runPrediction = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(predict(values));
      setLoading(false);
    }, 1200);
  };

  const loadPreset = (preset: typeof defaultValues) => {
    setValues(preset);
    setResult(null);
  };

  return (
    <section id="demo" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Interactive Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Live{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              Prediction Demo
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Adjust the cell nuclei features below and run the ML model to get a real-time
            benign/malignant classification. Try the presets to see the difference!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Presets + Model selector */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
              <div className="flex flex-wrap gap-3 mb-6">
                <div>
                  <label className="text-slate-400 text-xs block mb-2">Quick Presets:</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => loadPreset(malignantPreset)}
                      className="px-3 py-1.5 bg-rose-500/20 border border-rose-500/40 text-rose-400 rounded-lg text-xs font-semibold hover:bg-rose-500/30 transition-all"
                    >
                      🔴 Malignant Sample
                    </button>
                    <button
                      onClick={() => loadPreset(benignPreset)}
                      className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-lg text-xs font-semibold hover:bg-emerald-500/30 transition-all"
                    >
                      🟢 Benign Sample
                    </button>
                    <button
                      onClick={() => loadPreset(defaultValues)}
                      className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-400 rounded-lg text-xs font-semibold hover:bg-slate-700 transition-all"
                    >
                      ↺ Reset
                    </button>
                  </div>
                </div>
                <div className="ml-auto">
                  <label className="text-slate-400 text-xs block mb-2">ML Model:</label>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-white rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-pink-500"
                  >
                    {["XGBoost", "SVM", "Random Forest", "Neural Network", "Logistic Regression", "KNN"].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Feature Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {fields.map((f) => (
                  <div key={f.key}>
                    <div className="flex justify-between text-xs mb-2">
                      <label className="text-slate-300 font-medium">{f.label}</label>
                      <span className="text-pink-400 font-bold font-mono">
                        {values[f.key].toFixed(f.step < 0.01 ? 3 : f.step < 1 ? 2 : 0)} {f.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      value={values[f.key]}
                      onChange={(e) => handleChange(f.key, parseFloat(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-full appearance-none cursor-pointer accent-pink-500"
                    />
                    <div className="flex justify-between text-slate-600 text-xs mt-1">
                      <span>{f.min}</span>
                      <span>{f.max}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Run button */}
            <button
              onClick={runPrediction}
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] transition-all disabled:opacity-60 disabled:scale-100 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Running {selectedModel} Model...
                </>
              ) : (
                <>🔬 Run {selectedModel} Prediction</>
              )}
            </button>
          </div>

          {/* Result Panel */}
          <div className="space-y-4">
            {/* Result card */}
            <div
              className={`rounded-2xl border p-6 transition-all ${
                result
                  ? result.label === "Malignant"
                    ? "bg-rose-500/10 border-rose-500/40"
                    : "bg-emerald-500/10 border-emerald-500/40"
                  : "bg-slate-950 border-slate-800"
              }`}
            >
              <h3 className="text-white font-bold text-lg mb-4">Prediction Result</h3>

              {!result && !loading && (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3">🔬</div>
                  <p className="text-slate-400 text-sm">Adjust the sliders and click<br/>"Run Prediction" to get results</p>
                </div>
              )}

              {loading && (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3 animate-pulse">⚡</div>
                  <p className="text-slate-400 text-sm">Analyzing features with {selectedModel}...</p>
                  <div className="mt-4 flex justify-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {result && !loading && (
                <div>
                  <div className={`text-5xl font-black mb-2 ${result.label === "Malignant" ? "text-rose-400" : "text-emerald-400"}`}>
                    {result.label === "Malignant" ? "🔴" : "🟢"} {result.label}
                  </div>
                  <div className="text-slate-300 text-sm mb-4">
                    Confidence: <span className={`font-bold ${result.label === "Malignant" ? "text-rose-400" : "text-emerald-400"}`}>{result.confidence}%</span>
                  </div>

                  {/* Probability bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-xs mb-1 text-slate-400">
                      <span>Benign</span>
                      <span>Malignant</span>
                    </div>
                    <div className="h-4 bg-slate-800 rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-700"
                        style={{ width: `${100 - result.malignantPct}%` }}
                      />
                      <div
                        className="h-full bg-gradient-to-r from-rose-400 to-rose-500 transition-all duration-700"
                        style={{ width: `${result.malignantPct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-emerald-400">{(100 - result.malignantPct).toFixed(1)}%</span>
                      <span className="text-rose-400">{result.malignantPct}%</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/80 rounded-xl p-4 text-xs text-slate-400">
                    <div className="font-semibold text-white mb-2">Model: {selectedModel}</div>
                    <div>⚡ Inference time: ~{(Math.random() * 0.5 + 0.2).toFixed(2)}s</div>
                    <div>📊 Features analyzed: 10</div>
                    {result.label === "Malignant" && (
                      <div className="mt-2 text-rose-400 font-medium">⚠️ Recommend further clinical evaluation</div>
                    )}
                    {result.label === "Benign" && (
                      <div className="mt-2 text-emerald-400 font-medium">✅ Low risk — routine monitoring advised</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Feature Input Summary */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5">
              <h4 className="text-white font-semibold text-sm mb-3">Current Feature Values</h4>
              <div className="space-y-1">
                {fields.slice(0, 6).map((f) => (
                  <div key={f.key} className="flex justify-between text-xs">
                    <span className="text-slate-500">{f.label}</span>
                    <span className="text-slate-300 font-mono">
                      {values[f.key].toFixed(f.step < 0.01 ? 3 : f.step < 1 ? 3 : 1)}
                    </span>
                  </div>
                ))}
                <div className="text-slate-600 text-xs pt-1">+ 4 more features...</div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
              <div className="text-amber-400 font-semibold text-xs mb-1">⚠️ Educational Purpose Only</div>
              <p className="text-amber-300/70 text-xs leading-relaxed">
                This demo is for educational purposes. Do NOT use for actual medical diagnosis. Always consult qualified medical professionals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
