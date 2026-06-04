import { useState } from "react";

const algorithms = [
  {
    id: "svm",
    name: "Support Vector Machine",
    short: "SVM",
    icon: "⚡",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    accuracy: 97.8,
    precision: 97.2,
    recall: 96.8,
    f1: 97.0,
    auc: 98.5,
    description:
      "SVM finds the optimal hyperplane that maximally separates malignant and benign classes in high-dimensional feature space. Uses an RBF kernel for non-linear classification.",
    pros: ["Effective in high-dimensional spaces", "Memory efficient", "Works well with small datasets", "Robust to overfitting"],
    cons: ["Slow on large datasets", "Poor probability estimates", "Sensitive to feature scaling"],
    params: [
      { name: "Kernel", value: "RBF (Radial Basis Function)" },
      { name: "C (Regularization)", value: "1.0" },
      { name: "Gamma", value: "scale" },
    ],
  },
  {
    id: "rf",
    name: "Random Forest",
    short: "RF",
    icon: "🌲",
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    accuracy: 96.5,
    precision: 96.1,
    recall: 95.9,
    f1: 96.0,
    auc: 98.8,
    description:
      "An ensemble of 100–500 decision trees where each tree is trained on a random subset of features and samples. Final prediction uses majority voting.",
    pros: ["Handles missing values", "Built-in feature importance", "Resistant to overfitting", "Works with mixed data types"],
    cons: ["Less interpretable", "High memory usage", "Slow for real-time prediction"],
    params: [
      { name: "n_estimators", value: "200 trees" },
      { name: "max_features", value: "sqrt(n_features)" },
      { name: "max_depth", value: "None (fully grown)" },
    ],
  },
  {
    id: "xgboost",
    name: "XGBoost",
    short: "XGB",
    icon: "🚀",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    accuracy: 99.1,
    precision: 97.7,
    recall: 100,
    f1: 98.8,
    auc: 99.3,
    description:
      "Extreme Gradient Boosting builds trees sequentially, where each tree corrects errors of its predecessors. Includes L1/L2 regularization for preventing overfitting.",
    pros: ["State-of-the-art performance", "Built-in regularization", "Handles missing values", "Feature importance ranking"],
    cons: ["Many hyperparameters to tune", "Can overfit noisy data", "Less interpretable than single trees"],
    params: [
      { name: "n_estimators", value: "500" },
      { name: "learning_rate", value: "0.01" },
      { name: "max_depth", value: "6" },
    ],
  },
  {
    id: "lr",
    name: "Logistic Regression",
    short: "LR",
    icon: "📈",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/30",
    accuracy: 95.6,
    precision: 95.2,
    recall: 94.4,
    f1: 94.8,
    auc: 97.2,
    description:
      "A probabilistic linear model that outputs the probability of a tumor being malignant. Uses sigmoid activation and L2 regularization for binary classification.",
    pros: ["Highly interpretable", "Fast training and inference", "Outputs calibrated probabilities", "Low computational cost"],
    cons: ["Assumes linear decision boundary", "Sensitive to outliers", "May underfit complex relationships"],
    params: [
      { name: "Regularization", value: "L2 (Ridge)" },
      { name: "C", value: "1.0" },
      { name: "solver", value: "lbfgs" },
    ],
  },
  {
    id: "knn",
    name: "K-Nearest Neighbors",
    short: "KNN",
    icon: "🔍",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
    accuracy: 95.1,
    precision: 94.3,
    recall: 94.9,
    f1: 94.6,
    auc: 96.8,
    description:
      "Classifies a new sample by finding the K most similar samples in the training set. Uses Euclidean distance in the 30-dimensional feature space with K=5.",
    pros: ["Simple and intuitive", "No training phase", "Naturally handles multi-class", "Non-parametric"],
    cons: ["Slow prediction for large datasets", "Sensitive to irrelevant features", "Requires feature scaling", "High memory usage"],
    params: [
      { name: "K neighbors", value: "5" },
      { name: "Distance metric", value: "Euclidean" },
      { name: "Weights", value: "Uniform" },
    ],
  },
  {
    id: "nn",
    name: "Neural Network",
    short: "DNN",
    icon: "🧠",
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/30",
    accuracy: 98.2,
    precision: 97.8,
    recall: 97.6,
    f1: 97.7,
    auc: 99.1,
    description:
      "A multi-layer perceptron with 4 hidden layers (128→64→32→16 neurons) using ReLU activation, dropout regularization, and Adam optimizer for breast tumor classification.",
    pros: ["Learns complex feature interactions", "Automatically extracts patterns", "Highly scalable", "State-of-the-art for image data"],
    cons: ["Needs large training data", "Computationally expensive", "Black-box model", "Many hyperparameters"],
    params: [
      { name: "Architecture", value: "128→64→32→16→1" },
      { name: "Activation", value: "ReLU + Sigmoid" },
      { name: "Dropout", value: "0.3" },
    ],
  },
];

export default function Algorithms() {
  const [selected, setSelected] = useState(algorithms[0]);

  const MetricBar = ({ label, value, color }: { label: string; value: number; color: string }) => (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-400">{label}</span>
        <span className="text-white font-bold">{value}%</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );

  return (
    <section id="algorithms" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-pink-500/10 border border-pink-500/30 text-pink-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            ML Algorithms
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Classification{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              Algorithms
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Six state-of-the-art machine learning algorithms applied to breast cancer detection,
            each with unique strengths and performance characteristics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Algorithm List */}
          <div className="space-y-3">
            {algorithms.map((algo) => (
              <button
                key={algo.id}
                onClick={() => setSelected(algo)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selected.id === algo.id
                    ? `${algo.bgColor} ${algo.borderColor} scale-[1.02]`
                    : "bg-slate-900 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${algo.color} flex items-center justify-center text-xl shadow-lg`}
                  >
                    {algo.icon}
                  </span>
                  <div>
                    <div className="text-white font-semibold text-sm">{algo.name}</div>
                    <div className="text-slate-400 text-xs">Accuracy: {algo.accuracy}%</div>
                  </div>
                  <div className="ml-auto">
                    <div
                      className={`w-7 h-7 rounded-lg bg-gradient-to-br ${algo.color} flex items-center justify-center`}
                    >
                      <span className="text-white text-xs font-bold">{algo.short}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Algorithm Detail */}
          <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <span
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${selected.color} flex items-center justify-center text-3xl shadow-xl`}
              >
                {selected.icon}
              </span>
              <div>
                <h3 className="text-white text-2xl font-black">{selected.name}</h3>
                <div
                  className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r ${selected.color} text-white`}
                >
                  {selected.short}
                </div>
              </div>
            </div>

            <p className="text-slate-400 mb-8 leading-relaxed">{selected.description}</p>

            {/* Performance Metrics */}
            <div className="mb-8">
              <h4 className="text-white font-bold mb-4">Performance Metrics</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <MetricBar label="Accuracy" value={selected.accuracy} color={selected.color} />
                <MetricBar label="Precision" value={selected.precision} color={selected.color} />
                <MetricBar label="Recall (Sensitivity)" value={selected.recall} color={selected.color} />
                <MetricBar label="F1-Score" value={selected.f1} color={selected.color} />
                <div className="sm:col-span-2">
                  <MetricBar label="AUC-ROC" value={selected.auc} color={selected.color} />
                </div>
              </div>
            </div>

            {/* Hyperparameters */}
            <div className="mb-8">
              <h4 className="text-white font-bold mb-3">Key Hyperparameters</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selected.params.map((p, i) => (
                  <div key={i} className="bg-slate-900 rounded-xl p-3 border border-slate-800">
                    <div className="text-slate-500 text-xs mb-1">{p.name}</div>
                    <div className="text-white font-semibold text-sm">{p.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-emerald-400 font-bold mb-3">✅ Pros</h4>
                <ul className="space-y-2">
                  {selected.pros.map((p, i) => (
                    <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">+</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-rose-400 font-bold mb-3">❌ Cons</h4>
                <ul className="space-y-2">
                  {selected.cons.map((c, i) => (
                    <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                      <span className="text-rose-400 mt-0.5">−</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
